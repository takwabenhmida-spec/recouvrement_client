import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IntentionPayload {
  idDossier: number;
  typeIntention: string;
  commentaire?: string;
  datePaiementPrevue?: string;
  montantPropose?: number; // Ajouté pour paiement partiel
}

@Injectable({ providedIn: 'root' })
export class RecouvrementService {

  private apiUrl = 'http://localhost:5203/api';

  constructor(private http: HttpClient) {}

  soumettreReponse(payload: IntentionPayload): Observable<any> {
    return this.http.post(`${this.apiUrl}/intention`, payload);
  }

  // 1. Pour les messages LIBRES (non liés à une relance)
  envoyerMessageClient(token: string, idDossier: number, message: string): Observable<any> {
    // Le C# attend { Contenu: '...' } dans le body et idDossier dans l'URL
    return this.http.post(`${this.apiUrl}/client/message/${token}?idDossier=${idDossier}`, { contenu: message });
  }

  // 2. POUR LES RÉPONSES AUX RELANCES (Celui qui change le statut en "répondu")
  repondreRelance(token: string, idRelance: number, message: string): Observable<any> {
    // L'URL contient le token ET l'ID de la relance
    return this.http.post(`${this.apiUrl}/client/repondre-relance/${token}/${idRelance}`, { contenu: message });
  }
}