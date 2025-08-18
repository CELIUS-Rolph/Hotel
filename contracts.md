# Contrats API - La Coline Hôtel

## Architecture du Système

### Frontend (React)
- Interface utilisateur bilingue (FR/EN)
- Formulaires de réservation interactifs
- Gestion d'état avec Context API
- Mock data actuellement utilisée dans `/src/mock.js`

### Backend (FastAPI + MongoDB)
- API RESTful avec endpoints sécurisés
- Base de données MongoDB pour persistance
- Gestion des réservations en temps réel
- Validation des données avec Pydantic

## Modèles de Données

### 1. Room (Chambre)
```python
{
  "_id": ObjectId,
  "name": str,          # "Chambre Standard", "Chambre Supérieure", "Suite Présidentielle"
  "price": int,         # 2000 (en gdes)
  "currency": str,      # "gdes"
  "description": str,
  "amenities": [str],
  "max_guests": int,
  "image_url": str,
  "available": bool,
  "room_number": str
}
```

### 2. Reservation (Réservation)
```python
{
  "_id": ObjectId,
  "guest_name": str,
  "guest_email": str,
  "guest_phone": str,
  "check_in": datetime,
  "check_out": datetime,
  "room_type": str,
  "room_id": ObjectId,
  "num_guests": int,
  "special_requests": str,
  "status": str,        # "pending", "confirmed", "cancelled", "completed"
  "total_price": int,
  "currency": str,
  "created_at": datetime,
  "updated_at": datetime,
  "language": str       # "fr" ou "en"
}
```

### 3. Availability (Disponibilité)
```python
{
  "_id": ObjectId,
  "room_id": ObjectId,
  "date": datetime,
  "available": bool,
  "reserved_by": ObjectId  # référence à reservation_id si réservé
}
```

## Endpoints API

### 1. Gestion des Chambres
- `GET /api/rooms` - Liste toutes les chambres
- `GET /api/rooms/{room_id}` - Détails d'une chambre spécifique

### 2. Vérification de Disponibilité
- `POST /api/availability/check`
  ```json
  {
    "check_in": "2025-02-01",
    "check_out": "2025-02-05", 
    "room_type": "Chambre Standard",
    "num_guests": 2
  }
  ```
  Response:
  ```json
  {
    "available": true,
    "rooms": [
      {
        "room_id": "...",
        "name": "Chambre Standard",
        "price": 2000,
        "currency": "gdes",
        "total_nights": 4,
        "total_price": 8000
      }
    ]
  }
  ```

### 3. Gestion des Réservations
- `POST /api/reservations` - Créer une nouvelle réservation
  ```json
  {
    "guest_name": "Jean Dupont",
    "guest_email": "jean@example.com", 
    "guest_phone": "+509 1234 5678",
    "check_in": "2025-02-01",
    "check_out": "2025-02-05",
    "room_type": "Chambre Standard",
    "num_guests": 2,
    "special_requests": "Vue sur mer si possible",
    "language": "fr"
  }
  ```

- `GET /api/reservations` - Liste des réservations (admin)
- `GET /api/reservations/{reservation_id}` - Détails d'une réservation
- `PUT /api/reservations/{reservation_id}/status` - Modifier le statut

## Intégration Frontend/Backend

### Fichiers à Modifier

1. **Frontend - Remplacement des fonctions mock**
   - Remplacer `checkAvailability()` dans `/src/mock.js`
   - Remplacer `submitReservation()` dans `/src/mock.js`
   - Ajouter gestion des erreurs réseau
   - Ajouter indicateurs de chargement

2. **Frontend - Nouveau service API**
   - Créer `/src/services/api.js` pour les appels backend
   - Utiliser `REACT_APP_BACKEND_URL` depuis `.env`
   - Gestion centralisée des erreurs

### Flux de Réservation

1. **Utilisateur sélectionne dates et chambre**
2. **Frontend appelle `POST /api/availability/check`**
3. **Backend vérifie disponibilité en temps réel**
4. **Frontend affiche prix et disponibilité**
5. **Utilisateur remplit formulaire personnel**
6. **Frontend appelle `POST /api/reservations`**
7. **Backend créé réservation et bloque les dates**
8. **Frontend affiche confirmation**

## Données Mock à Remplacer

### Dans `/src/mock.js`
- `mockData.rooms` → API endpoint `/api/rooms`
- `checkAvailability()` → API endpoint `/api/availability/check`  
- `submitReservation()` → API endpoint `/api/reservations`
- `mockReservations[]` → Base de données MongoDB

### Nouvelles Données Backend
- 3 types de chambres avec vraies données
- Multiple rooms par type (ex: 5 chambres standard)
- Calendrier de disponibilité dynamique
- Historique des réservations

## Sécurité & Validation

- Validation des dates (pas de réservation dans le passé)
- Validation email/téléphone
- Sanitisation des données utilisateur
- Rate limiting sur les endpoints
- Logs des réservations pour audit

## Tests à Effectuer

1. **Tests API Backend**
   - Création de réservation valide
   - Vérification de disponibilité
   - Gestion des conflits de dates
   - Validation des données

2. **Tests Intégration Frontend/Backend**
   - Formulaire de réservation complet
   - Changement de langue
   - Gestion des erreurs réseau
   - UX de chargement

## Notifications (Optionnel)
- Email de confirmation de réservation
- SMS de rappel (si intégration Twilio)
- Notifications admin pour nouvelles réservations