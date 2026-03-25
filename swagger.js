const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'AssurMoi API',
            version: '1.0.0',
            description: 'API de gestion de sinistres automobiles — AssurMoi',
            contact: {
                name: 'SupDeVinci M2 Dev 2026'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Serveur de développement'
            }
        ],
        tags: [
            { name: 'Users', description: 'Gestion des utilisateurs' },
            { name: 'Contrats', description: 'Gestion des contrats d\'assurance' },
            { name: 'Sinistres', description: 'Déclaration et gestion des sinistres' },
            { name: 'Dossiers', description: 'Suivi des dossiers d\'indemnisation' },
            { name: 'Documents', description: 'Upload et validation de documents' },
            { name: 'ActionLogs', description: 'Journal d\'audit des actions' },
            { name: 'Notifications', description: 'Notifications utilisateurs' },
            { name: 'Auth', description: 'Authentification, reset mot de passe et 2FA' }
        ],
        components: {
            schemas: {
                // ==================== USER ====================
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        username: { type: 'string', example: 'admin_dupont' },
                        password: { type: 'string', example: 'hashed_password' },
                        firstname: { type: 'string', example: 'Jean' },
                        lastname: { type: 'string', example: 'Dupont' },
                        email: { type: 'string', format: 'email', example: 'admin@assurmoi.fr' },
                        phone: { type: 'string', example: '0601020304' },
                        role: {
                            type: 'string',
                            enum: ['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure']
                        },
                        is_active: { type: 'boolean', example: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                UserCreate: {
                    type: 'object',
                    required: ['username', 'email', 'password', 'role'],
                    properties: {
                        username: { type: 'string', example: 'nouveau_user' },
                        email: { type: 'string', format: 'email', example: 'user@assurmoi.fr' },
                        password: { type: 'string', example: 'motdepasse123' },
                        firstname: { type: 'string', example: 'Marie' },
                        lastname: { type: 'string', example: 'Martin' },
                        phone: { type: 'string', example: '0612345678' },
                        role: {
                            type: 'string',
                            enum: ['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure']
                        }
                    }
                },
                UserUpdate: {
                    type: 'object',
                    properties: {
                        username: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' },
                        firstname: { type: 'string' },
                        lastname: { type: 'string' },
                        phone: { type: 'string' },
                        role: {
                            type: 'string',
                            enum: ['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure']
                        }
                    }
                },

                // ==================== CONTRAT ====================
                Contrat: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        reference: { type: 'string', example: 'CTR-2026-001' },
                        type: {
                            type: 'string',
                            enum: ['tous_risques', 'tiers', 'tiers_etendu', 'responsabilite_civile']
                        },
                        insured_id: { type: 'integer', example: 5 },
                        vehicle_registration: { type: 'string', example: 'AB-123-CD' },
                        franchise_amount: { type: 'number', example: 500.00 },
                        start_date: { type: 'string', format: 'date', example: '2026-01-01' },
                        end_date: { type: 'string', format: 'date', example: '2027-01-01' },
                        is_active: { type: 'boolean', example: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                ContratCreate: {
                    type: 'object',
                    required: ['reference', 'type', 'insured_id', 'vehicle_registration', 'start_date', 'end_date'],
                    properties: {
                        reference: { type: 'string', example: 'CTR-2026-003' },
                        type: {
                            type: 'string',
                            enum: ['tous_risques', 'tiers', 'tiers_etendu', 'responsabilite_civile']
                        },
                        insured_id: { type: 'integer', example: 5 },
                        vehicle_registration: { type: 'string', example: 'EF-456-GH' },
                        franchise_amount: { type: 'number', example: 300.00 },
                        start_date: { type: 'string', format: 'date', example: '2026-04-01' },
                        end_date: { type: 'string', format: 'date', example: '2027-04-01' }
                    }
                },

                // ==================== SINISTRE ====================
                Sinistre: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        reference: { type: 'string', example: 'SIN-2026-0001' },
                        contrat_id: { type: 'integer', example: 1 },
                        vehicle_registration: { type: 'string', example: 'AB-123-CD' },
                        driver_firstname: { type: 'string', example: 'Jean' },
                        driver_lastname: { type: 'string', example: 'Durand' },
                        driver_is_insured: { type: 'boolean', example: true },
                        call_datetime: { type: 'string', format: 'date-time' },
                        accident_datetime: { type: 'string', format: 'date-time' },
                        context: { type: 'string', example: 'Accident sur autoroute A6' },
                        liability_engaged: { type: 'boolean', example: true },
                        liability_percentage: { type: 'integer', example: 50 },
                        status: {
                            type: 'string',
                            enum: ['en_attente_validation', 'valide', 'rejete', 'en_cours', 'cloture']
                        },
                        insured_id: { type: 'integer', example: 5 },
                        created_by: { type: 'integer', example: 4 },
                        validated_by: { type: 'integer', nullable: true },
                        validated_at: { type: 'string', format: 'date-time', nullable: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                SinistreCreate: {
                    type: 'object',
                    required: ['contrat_id', 'vehicle_registration', 'driver_firstname', 'driver_lastname', 'driver_is_insured', 'call_datetime', 'accident_datetime', 'context', 'liability_engaged', 'insured_id', 'created_by'],
                    properties: {
                        contrat_id: { type: 'integer', example: 1 },
                        vehicle_registration: { type: 'string', example: 'AB-123-CD' },
                        driver_firstname: { type: 'string', example: 'Jean' },
                        driver_lastname: { type: 'string', example: 'Durand' },
                        driver_is_insured: { type: 'boolean', example: true },
                        call_datetime: { type: 'string', format: 'date-time' },
                        accident_datetime: { type: 'string', format: 'date-time' },
                        context: { type: 'string', example: 'Collision au carrefour' },
                        liability_engaged: { type: 'boolean', example: true },
                        liability_percentage: { type: 'integer', example: 50 },
                        insured_id: { type: 'integer', example: 5 },
                        created_by: { type: 'integer', example: 4 }
                    }
                },
                SinistreValidate: {
                    type: 'object',
                    required: ['validated_by', 'approved'],
                    properties: {
                        validated_by: { type: 'integer', example: 2 },
                        approved: { type: 'boolean', example: true }
                    }
                },

                // ==================== DOSSIER ====================
                Dossier: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        numero_dossier: { type: 'string', example: 'DOS-2026-0001' },
                        sinistre_id: { type: 'integer', example: 1 },
                        assigned_to: { type: 'integer', example: 2 },
                        status: {
                            type: 'string',
                            enum: [
                                'ouvert', 'documents_en_attente', 'documents_recus', 'documents_valides',
                                'expertise_planifiee', 'expertise_en_cours', 'rapport_expertise_recu',
                                'diagnostic_emis', 'reparable_devis_en_attente', 'reparable_devis_recu',
                                'reparable_devis_valide', 'reparable_reparation_en_cours',
                                'reparable_reparation_terminee', 'reparable_facture_recue',
                                'non_reparable_valeur_estimee', 'non_reparable_proposition_envoyee',
                                'non_reparable_accord_assure', 'non_reparable_epave_recuperee',
                                'indemnisation_calculee', 'paiement_en_cours', 'paiement_effectue', 'cloture'
                            ]
                        },
                        scenario: {
                            type: 'string',
                            enum: ['reparable', 'non_reparable'],
                            nullable: true
                        },
                        diagnostic: { type: 'string', nullable: true },
                        expert_name: { type: 'string', nullable: true },
                        expertise_date: { type: 'string', format: 'date', nullable: true },
                        expertise_report: { type: 'string', nullable: true },
                        repair_estimate: { type: 'number', nullable: true },
                        repair_invoice: { type: 'number', nullable: true },
                        vehicle_value: { type: 'number', nullable: true },
                        insured_agreement: { type: 'boolean', nullable: true },
                        wreck_recovered: { type: 'boolean', nullable: true },
                        indemnisation_amount: { type: 'number', nullable: true },
                        payment_date: { type: 'string', format: 'date', nullable: true },
                        guarantee_delay_end: { type: 'string', format: 'date', nullable: true },
                        closed_at: { type: 'string', format: 'date-time', nullable: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                DossierCreate: {
                    type: 'object',
                    required: ['sinistre_id'],
                    properties: {
                        sinistre_id: { type: 'integer', example: 1 },
                        assigned_to: { type: 'integer', example: 2 }
                    }
                },
                DossierAdvance: {
                    type: 'object',
                    required: ['status'],
                    properties: {
                        status: { type: 'string', example: 'expertise_en_cours' },
                        diagnostic: { type: 'string', example: 'reparable' },
                        expert_name: { type: 'string' },
                        expertise_date: { type: 'string', format: 'date' },
                        expertise_report: { type: 'string' },
                        repair_estimate: { type: 'number' },
                        repair_invoice: { type: 'number' },
                        vehicle_value: { type: 'number' },
                        insured_agreement: { type: 'boolean' },
                        wreck_recovered: { type: 'boolean' },
                        indemnisation_amount: { type: 'number' }
                    }
                },

                // ==================== DOCUMENT ====================
                Document: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        sinistre_id: { type: 'integer', nullable: true },
                        dossier_id: { type: 'integer', nullable: true },
                        type: {
                            type: 'string',
                            enum: ['attestation_assurance', 'carte_grise', 'permis_conduire', 'constat_amiable', 'piece_identite', 'rapport_expertise', 'facture']
                        },
                        file_path: { type: 'string', example: '/uploads/docs/att_001.pdf' },
                        original_filename: { type: 'string', example: 'attestation.pdf' },
                        validation_required: { type: 'boolean' },
                        validation_status: {
                            type: 'string',
                            enum: ['en_attente', 'approuve', 'rejete']
                        },
                        validated_by: { type: 'integer', nullable: true },
                        validated_at: { type: 'string', format: 'date-time', nullable: true },
                        uploaded_by: { type: 'integer', example: 4 },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                DocumentCreate: {
                    type: 'object',
                    required: ['type', 'file_path', 'original_filename', 'uploaded_by'],
                    properties: {
                        sinistre_id: { type: 'integer', example: 1 },
                        dossier_id: { type: 'integer' },
                        type: {
                            type: 'string',
                            enum: ['attestation_assurance', 'carte_grise', 'permis_conduire', 'constat_amiable', 'piece_identite', 'rapport_expertise', 'facture']
                        },
                        file_path: { type: 'string', example: '/uploads/docs/doc.pdf' },
                        original_filename: { type: 'string', example: 'mon_document.pdf' },
                        uploaded_by: { type: 'integer', example: 4 }
                    }
                },
                DocumentValidate: {
                    type: 'object',
                    required: ['validated_by', 'approved'],
                    properties: {
                        validated_by: { type: 'integer', example: 2 },
                        approved: { type: 'boolean', example: true }
                    }
                },

                // ==================== ACTIONLOG ====================
                ActionLog: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        entity_type: { type: 'string', example: 'Sinistre' },
                        entity_id: { type: 'integer', example: 1 },
                        action: { type: 'string', example: 'create' },
                        description: { type: 'string', example: 'Création du sinistre SIN-2026-0001' },
                        user_id: { type: 'integer', example: 2 },
                        createdAt: { type: 'string', format: 'date-time' }
                    }
                },
                ActionLogCreate: {
                    type: 'object',
                    required: ['entity_type', 'entity_id', 'action', 'user_id'],
                    properties: {
                        entity_type: {
                            type: 'string',
                            enum: ['User', 'Contrat', 'Sinistre', 'Dossier', 'Document']
                        },
                        entity_id: { type: 'integer', example: 1 },
                        action: {
                            type: 'string',
                            enum: ['create', 'update', 'delete', 'validate', 'reject', 'advance', 'toggle_active']
                        },
                        description: { type: 'string', example: 'Action description' },
                        user_id: { type: 'integer', example: 2 }
                    }
                },

                // ==================== NOTIFICATION ====================
                Notification: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        user_id: { type: 'integer', example: 2 },
                        type: {
                            type: 'string',
                            enum: [
                                'sinistre_cree', 'sinistre_valide', 'sinistre_rejete',
                                'dossier_ouvert', 'dossier_avance', 'dossier_cloture',
                                'document_uploade', 'document_valide', 'document_rejete', 'general'
                            ]
                        },
                        title: { type: 'string', example: 'Nouveau sinistre' },
                        message: { type: 'string', example: 'Un sinistre a été déclaré' },
                        entity_type: { type: 'string', nullable: true },
                        entity_id: { type: 'integer', nullable: true },
                        is_read: { type: 'boolean', example: false },
                        read_at: { type: 'string', format: 'date-time', nullable: true },
                        createdAt: { type: 'string', format: 'date-time' }
                    }
                },
                NotificationCreate: {
                    type: 'object',
                    required: ['user_id', 'type', 'title', 'message'],
                    properties: {
                        user_id: { type: 'integer', example: 2 },
                        type: {
                            type: 'string',
                            enum: [
                                'sinistre_cree', 'sinistre_valide', 'sinistre_rejete',
                                'dossier_ouvert', 'dossier_avance', 'dossier_cloture',
                                'document_uploade', 'document_valide', 'document_rejete', 'general'
                            ]
                        },
                        title: { type: 'string', example: 'Notification titre' },
                        message: { type: 'string', example: 'Contenu du message' },
                        entity_type: { type: 'string', example: 'Sinistre' },
                        entity_id: { type: 'integer', example: 1 }
                    }
                },

                // ==================== AUTH ====================
                PasswordResetRequest: {
                    type: 'object',
                    required: ['email'],
                    properties: {
                        email: { type: 'string', format: 'email', example: 'user@assurmoi.fr' }
                    }
                },
                PasswordReset: {
                    type: 'object',
                    required: ['token', 'new_password'],
                    properties: {
                        token: { type: 'string', example: 'abc123def456...' },
                        new_password: { type: 'string', example: 'nouveaumotdepasse123' }
                    }
                },
                TwoFactorRequest: {
                    type: 'object',
                    required: ['user_id', 'method'],
                    properties: {
                        user_id: { type: 'integer', example: 5 },
                        method: { type: 'string', enum: ['email', 'sms'], example: 'email' }
                    }
                },
                TwoFactorVerify: {
                    type: 'object',
                    required: ['user_id', 'code'],
                    properties: {
                        user_id: { type: 'integer', example: 5 },
                        code: { type: 'string', example: '482937' }
                    }
                },

                // ==================== COMMON ====================
                Error: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                        stacktrace: { type: 'array', items: { type: 'object' } }
                    }
                },
                ValidationError: {
                    type: 'object',
                    properties: {
                        errors: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    type: { type: 'string' },
                                    value: { type: 'string' },
                                    msg: { type: 'string' },
                                    path: { type: 'string' },
                                    location: { type: 'string' }
                                }
                            }
                        }
                    }
                }
            }
        },

        // ==================== PATHS ====================
        paths: {
            // ==================== USER ROUTES ====================
            '/user': {
                get: {
                    tags: ['Users'],
                    summary: 'Lister tous les utilisateurs',
                    parameters: [
                        { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Recherche par nom/prénom/username' },
                        { name: 'role', in: 'query', schema: { type: 'string', enum: ['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure'] } },
                        { name: 'is_active', in: 'query', schema: { type: 'string', enum: ['true', 'false'] } }
                    ],
                    responses: {
                        200: {
                            description: 'Liste des utilisateurs',
                            content: { 'application/json': { schema: { type: 'object', properties: { users: { type: 'array', items: { $ref: '#/components/schemas/User' } } } } } }
                        }
                    }
                },
                post: {
                    tags: ['Users'],
                    summary: 'Créer un utilisateur',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/UserCreate' } } }
                    },
                    responses: {
                        201: { description: 'Utilisateur créé', content: { 'application/json': { schema: { type: 'object', properties: { user: { $ref: '#/components/schemas/User' } } } } } },
                        400: { description: 'Erreur de validation', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } }
                    }
                }
            },
            '/user/{id}': {
                get: {
                    tags: ['Users'],
                    summary: 'Récupérer un utilisateur',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Utilisateur trouvé', content: { 'application/json': { schema: { type: 'object', properties: { user: { $ref: '#/components/schemas/User' } } } } } },
                        404: { description: 'Utilisateur non trouvé' }
                    }
                },
                put: {
                    tags: ['Users'],
                    summary: 'Modifier un utilisateur',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/UserUpdate' } } }
                    },
                    responses: {
                        200: { description: 'Utilisateur modifié' },
                        400: { description: 'Erreur' }
                    }
                },
                delete: {
                    tags: ['Users'],
                    summary: 'Supprimer un utilisateur',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Utilisateur supprimé' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/user/{id}/toggle-active': {
                patch: {
                    tags: ['Users'],
                    summary: 'Activer/désactiver un utilisateur',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Statut modifié' },
                        404: { description: 'Utilisateur non trouvé' }
                    }
                }
            },

            // ==================== CONTRAT ROUTES ====================
            '/contrat': {
                get: {
                    tags: ['Contrats'],
                    summary: 'Lister tous les contrats',
                    parameters: [
                        { name: 'insured_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'is_active', in: 'query', schema: { type: 'string', enum: ['true', 'false'] } },
                        { name: 'vehicle_registration', in: 'query', schema: { type: 'string' } }
                    ],
                    responses: {
                        200: { description: 'Liste des contrats', content: { 'application/json': { schema: { type: 'object', properties: { contrats: { type: 'array', items: { $ref: '#/components/schemas/Contrat' } } } } } } }
                    }
                },
                post: {
                    tags: ['Contrats'],
                    summary: 'Créer un contrat',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/ContratCreate' } } }
                    },
                    responses: {
                        201: { description: 'Contrat créé' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/contrat/{id}': {
                get: {
                    tags: ['Contrats'],
                    summary: 'Récupérer un contrat',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Contrat trouvé' },
                        404: { description: 'Contrat non trouvé' }
                    }
                },
                put: {
                    tags: ['Contrats'],
                    summary: 'Modifier un contrat',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/ContratCreate' } } }
                    },
                    responses: {
                        200: { description: 'Contrat modifié' },
                        400: { description: 'Erreur' }
                    }
                },
                delete: {
                    tags: ['Contrats'],
                    summary: 'Supprimer un contrat',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Contrat supprimé' }
                    }
                }
            },

            // ==================== SINISTRE ROUTES ====================
            '/sinistre': {
                get: {
                    tags: ['Sinistres'],
                    summary: 'Lister tous les sinistres',
                    parameters: [
                        { name: 'status', in: 'query', schema: { type: 'string', enum: ['en_attente_validation', 'valide', 'rejete', 'en_cours', 'cloture'] } },
                        { name: 'insured_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'contrat_id', in: 'query', schema: { type: 'integer' } }
                    ],
                    responses: {
                        200: { description: 'Liste des sinistres', content: { 'application/json': { schema: { type: 'object', properties: { sinistres: { type: 'array', items: { $ref: '#/components/schemas/Sinistre' } } } } } } }
                    }
                },
                post: {
                    tags: ['Sinistres'],
                    summary: 'Déclarer un sinistre',
                    description: 'Crée un sinistre avec une référence auto-générée SIN-YYYY-XXXX. La responsabilité à 0% si non engagée.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/SinistreCreate' } } }
                    },
                    responses: {
                        201: { description: 'Sinistre créé' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/sinistre/{id}': {
                get: {
                    tags: ['Sinistres'],
                    summary: 'Récupérer un sinistre',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Sinistre trouvé' },
                        404: { description: 'Sinistre non trouvé' }
                    }
                },
                put: {
                    tags: ['Sinistres'],
                    summary: 'Modifier un sinistre',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Sinistre modifié' },
                        400: { description: 'Erreur' }
                    }
                },
                delete: {
                    tags: ['Sinistres'],
                    summary: 'Supprimer un sinistre',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Sinistre supprimé' }
                    }
                }
            },
            '/sinistre/{id}/validate': {
                patch: {
                    tags: ['Sinistres'],
                    summary: 'Valider ou rejeter un sinistre',
                    description: 'Le gestionnaire approuve ou rejette le sinistre.',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/SinistreValidate' } } }
                    },
                    responses: {
                        200: { description: 'Sinistre validé/rejeté' },
                        400: { description: 'Sinistre déjà traité ou pas en attente' },
                        404: { description: 'Sinistre non trouvé' }
                    }
                }
            },

            // ==================== DOSSIER ROUTES ====================
            '/dossier': {
                get: {
                    tags: ['Dossiers'],
                    summary: 'Lister tous les dossiers',
                    parameters: [
                        { name: 'status', in: 'query', schema: { type: 'string' } },
                        { name: 'assigned_to', in: 'query', schema: { type: 'integer' } },
                        { name: 'scenario', in: 'query', schema: { type: 'string', enum: ['reparable', 'non_reparable'] } }
                    ],
                    responses: {
                        200: { description: 'Liste des dossiers' }
                    }
                },
                post: {
                    tags: ['Dossiers'],
                    summary: 'Ouvrir un dossier',
                    description: 'Crée un dossier pour un sinistre validé. Référence auto-générée DOS-YYYY-XXXX. Vérifie que le sinistre est validé et qu\'aucun dossier n\'existe déjà.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/DossierCreate' } } }
                    },
                    responses: {
                        201: { description: 'Dossier créé' },
                        400: { description: 'Sinistre non validé ou dossier existant' }
                    }
                }
            },
            '/dossier/{id}': {
                get: {
                    tags: ['Dossiers'],
                    summary: 'Récupérer un dossier',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Dossier trouvé' },
                        404: { description: 'Dossier non trouvé' }
                    }
                },
                delete: {
                    tags: ['Dossiers'],
                    summary: 'Supprimer un dossier',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Dossier supprimé' }
                    }
                }
            },
            '/dossier/{id}/advance': {
                patch: {
                    tags: ['Dossiers'],
                    summary: 'Avancer un dossier dans le workflow',
                    description: 'Fait progresser le dossier à travers les 22 étapes. Le diagnostic détermine le scénario (réparable/non réparable). Le paiement déclenche un délai de garantie de 48h. La clôture est horodatée automatiquement.',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/DossierAdvance' } } }
                    },
                    responses: {
                        200: { description: 'Dossier avancé' },
                        400: { description: 'Transition invalide' },
                        404: { description: 'Dossier non trouvé' }
                    }
                }
            },

            // ==================== DOCUMENT ROUTES ====================
            '/document': {
                get: {
                    tags: ['Documents'],
                    summary: 'Lister tous les documents',
                    parameters: [
                        { name: 'sinistre_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'dossier_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'type', in: 'query', schema: { type: 'string' } },
                        { name: 'validation_status', in: 'query', schema: { type: 'string', enum: ['en_attente', 'approuve', 'rejete'] } },
                        { name: 'validation_required', in: 'query', schema: { type: 'string', enum: ['true', 'false'] } }
                    ],
                    responses: {
                        200: { description: 'Liste des documents' }
                    }
                },
                post: {
                    tags: ['Documents'],
                    summary: 'Uploader un document',
                    description: 'Crée un document. Les attestations d\'assurance nécessitent automatiquement une validation du gestionnaire.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/DocumentCreate' } } }
                    },
                    responses: {
                        201: { description: 'Document créé' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/document/{id}': {
                get: {
                    tags: ['Documents'],
                    summary: 'Récupérer un document',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Document trouvé' },
                        404: { description: 'Document non trouvé' }
                    }
                },
                delete: {
                    tags: ['Documents'],
                    summary: 'Supprimer un document',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Document supprimé' }
                    }
                }
            },
            '/document/{id}/validate': {
                patch: {
                    tags: ['Documents'],
                    summary: 'Valider ou rejeter un document',
                    description: 'Le gestionnaire approuve ou rejette un document qui nécessite validation.',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/DocumentValidate' } } }
                    },
                    responses: {
                        200: { description: 'Document validé/rejeté' },
                        400: { description: 'Document ne nécessite pas de validation ou déjà traité' },
                        404: { description: 'Document non trouvé' }
                    }
                }
            },

            // ==================== ACTIONLOG ROUTES ====================
            '/action-log': {
                get: {
                    tags: ['ActionLogs'],
                    summary: 'Lister tous les logs d\'action',
                    parameters: [
                        { name: 'entity_type', in: 'query', schema: { type: 'string' } },
                        { name: 'entity_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'action', in: 'query', schema: { type: 'string' } },
                        { name: 'user_id', in: 'query', schema: { type: 'integer' } }
                    ],
                    responses: {
                        200: { description: 'Liste des logs' }
                    }
                },
                post: {
                    tags: ['ActionLogs'],
                    summary: 'Créer un log d\'action',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/ActionLogCreate' } } }
                    },
                    responses: {
                        201: { description: 'Log créé' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/action-log/{id}': {
                get: {
                    tags: ['ActionLogs'],
                    summary: 'Récupérer un log d\'action',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Log trouvé' },
                        404: { description: 'Log non trouvé' }
                    }
                }
            },
            '/action-log/entity/{entity_type}/{entity_id}': {
                get: {
                    tags: ['ActionLogs'],
                    summary: 'Historique d\'une entité',
                    description: 'Récupère tous les logs liés à une entité spécifique.',
                    parameters: [
                        { name: 'entity_type', in: 'path', required: true, schema: { type: 'string', enum: ['User', 'Contrat', 'Sinistre', 'Dossier', 'Document'] } },
                        { name: 'entity_id', in: 'path', required: true, schema: { type: 'integer' } }
                    ],
                    responses: {
                        200: { description: 'Historique de l\'entité' }
                    }
                }
            },

            // ==================== NOTIFICATION ROUTES ====================
            '/notification': {
                get: {
                    tags: ['Notifications'],
                    summary: 'Lister toutes les notifications',
                    parameters: [
                        { name: 'user_id', in: 'query', schema: { type: 'integer' } },
                        { name: 'type', in: 'query', schema: { type: 'string' } },
                        { name: 'is_read', in: 'query', schema: { type: 'string', enum: ['true', 'false'] } }
                    ],
                    responses: {
                        200: { description: 'Liste des notifications' }
                    }
                },
                post: {
                    tags: ['Notifications'],
                    summary: 'Créer une notification',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/NotificationCreate' } } }
                    },
                    responses: {
                        201: { description: 'Notification créée' },
                        400: { description: 'Erreur' }
                    }
                }
            },
            '/notification/user/{user_id}': {
                get: {
                    tags: ['Notifications'],
                    summary: 'Notifications d\'un utilisateur',
                    parameters: [
                        { name: 'user_id', in: 'path', required: true, schema: { type: 'integer' } },
                        { name: 'is_read', in: 'query', schema: { type: 'string', enum: ['true', 'false'] } },
                        { name: 'type', in: 'query', schema: { type: 'string' } }
                    ],
                    responses: {
                        200: { description: 'Notifications de l\'utilisateur' }
                    }
                }
            },
            '/notification/user/{user_id}/read-all': {
                patch: {
                    tags: ['Notifications'],
                    summary: 'Marquer toutes les notifications comme lues',
                    parameters: [{ name: 'user_id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Toutes les notifications marquées comme lues' }
                    }
                }
            },
            '/notification/{id}': {
                get: {
                    tags: ['Notifications'],
                    summary: 'Récupérer une notification',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Notification trouvée' },
                        404: { description: 'Notification non trouvée' }
                    }
                },
                delete: {
                    tags: ['Notifications'],
                    summary: 'Supprimer une notification',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Notification supprimée' }
                    }
                }
            },
            '/notification/{id}/read': {
                patch: {
                    tags: ['Notifications'],
                    summary: 'Marquer une notification comme lue',
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Notification marquée comme lue' },
                        400: { description: 'Notification déjà lue' },
                        404: { description: 'Notification non trouvée' }
                    }
                }
            },

            // ==================== AUTH ROUTES ====================
            '/auth/password-reset/request': {
                post: {
                    tags: ['Auth'],
                    summary: 'Demander un reset de mot de passe',
                    description: 'Génère un token de réinitialisation valable 1 heure. Invalide les anciens tokens.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/PasswordResetRequest' } } }
                    },
                    responses: {
                        201: { description: 'Token généré' },
                        404: { description: 'Email non trouvé' }
                    }
                }
            },
            '/auth/password-reset/verify/{token}': {
                get: {
                    tags: ['Auth'],
                    summary: 'Vérifier un token de reset',
                    parameters: [{ name: 'token', in: 'path', required: true, schema: { type: 'string' } }],
                    responses: {
                        200: { description: 'Token valide' },
                        400: { description: 'Token invalide ou expiré' }
                    }
                }
            },
            '/auth/password-reset/reset': {
                post: {
                    tags: ['Auth'],
                    summary: 'Réinitialiser le mot de passe',
                    description: 'Utilise le token pour changer le mot de passe. Le token est marqué comme utilisé.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/PasswordReset' } } }
                    },
                    responses: {
                        200: { description: 'Mot de passe réinitialisé' },
                        400: { description: 'Token invalide ou expiré' }
                    }
                }
            },
            '/auth/2fa/request': {
                post: {
                    tags: ['Auth'],
                    summary: 'Demander un code 2FA',
                    description: 'Génère un code à 6 chiffres valable 10 minutes. Envoyé par email ou SMS.',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/TwoFactorRequest' } } }
                    },
                    responses: {
                        201: { description: 'Code généré et envoyé' },
                        404: { description: 'Utilisateur non trouvé' }
                    }
                }
            },
            '/auth/2fa/verify': {
                post: {
                    tags: ['Auth'],
                    summary: 'Vérifier un code 2FA',
                    requestBody: {
                        required: true,
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/TwoFactorVerify' } } }
                    },
                    responses: {
                        200: { description: 'Authentification réussie' },
                        400: { description: 'Code invalide ou expiré' }
                    }
                }
            }
        }
    },
    apis: []
};

const swaggerSpec = swaggerJsdoc(options);

function setupSwagger(app) {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
        customCss: '.swagger-ui .topbar { display: none }',
        customSiteTitle: 'AssurMoi API Documentation'
    }));

    // Endpoint pour le JSON brut (utile pour Postman import)
    app.get('/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerSpec);
    });
}

module.exports = setupSwagger;
