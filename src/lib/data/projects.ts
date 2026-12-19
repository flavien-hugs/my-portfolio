import { type LocalizedString } from '$lib/i18n.svelte';

export type Screenshot = {
	/** File name without extension, in src/lib/assets/screenshots/<slug>/ */
	name: string;
	width: number;
	height: number;
	alt: LocalizedString;
};

export type ProjectLink = {
	label: LocalizedString;
	url: string;
	/** Offline links are kept here but hidden from visitors. */
	online: boolean;
};

export type Project = {
	slug: string;
	title: string | LocalizedString;
	description: LocalizedString;
	longDescription: LocalizedString;
	stack: string[];
	featured: boolean;
	/** Private repositories answer 404 to visitors, so they are never linked. */
	repo: { url: string; private: boolean };
	links?: ProjectLink[];
	/** The first screenshot is the cover. */
	screenshots: [Screenshot, ...Screenshot[]];
	/** The screens were filled with sample data. */
	sampleData?: boolean;
	features: LocalizedString[];
	architecture: LocalizedString[];
	value: LocalizedString;
	status?: 'production' | 'development';
};

export function onlineLinks(project: Project): ProjectLink[] {
	return (project.links ?? []).filter((link) => link.online);
}

export const projects: Project[] = [
	{
		slug: 'paygate-africa',
		title: 'Paygate Africa',
		description: {
			en: 'Python package that puts several African payment providers behind a single interface.',
			fr: 'Package Python qui réunit plusieurs fournisseurs de paiement africains derrière une seule interface.'
		},
		longDescription: {
			en: 'Every payment provider has its own API, its own statuses and its own quirks. Paygate Africa hides them behind two methods, one to start a payment and one to verify it. The package is published on PyPI and only relies on the Python standard library.',
			fr: "Chaque fournisseur de paiement a son API, ses statuts et ses particularités. Paygate Africa les masque derrière deux méthodes : l'une lance le paiement, l'autre le vérifie. Le package est publié sur PyPI et n'utilise que la bibliothèque standard de Python."
		},
		stack: ['Python', 'asyncio', 'CinetPay', 'Kkiapay', 'Poetry', 'GitHub Actions'],
		featured: true,
		repo: { url: 'https://github.com/flavien-hugs/paygate-africa', private: false },
		links: [
			{
				label: { en: 'Documentation', fr: 'Documentation' },
				url: 'https://flavien-hugs.github.io/paygate-africa/',
				online: true
			},
			{
				label: { en: 'PyPI package', fr: 'Package PyPI' },
				url: 'https://pypi.org/project/paygate-africa/',
				online: true
			}
		],
		screenshots: [
			{
				name: 'docs',
				width: 1440,
				height: 900,
				alt: {
					en: 'Home page of the Paygate Africa documentation',
					fr: "Page d'accueil de la documentation de Paygate Africa"
				}
			}
		],
		features: [
			{
				en: 'Start and verify a payment with the same two methods for every provider',
				fr: 'Lancer et vérifier un paiement avec les deux mêmes méthodes, quel que soit le fournisseur'
			},
			{
				en: 'CinetPay and Kkiapay supported, PayDunya in progress',
				fr: 'CinetPay et Kkiapay pris en charge, PayDunya en cours'
			},
			{
				en: 'Same result format whatever the provider answers',
				fr: 'Même format de résultat, quelle que soit la réponse du fournisseur'
			},
			{
				en: 'Documentation site and integration examples',
				fr: "Site de documentation et exemples d'intégration"
			}
		],
		architecture: [
			{
				en: 'Python protocols (PEP 544): any object with the right attributes is a valid transaction',
				fr: 'Protocoles Python (PEP 544) : tout objet qui a les bons attributs est une transaction valide'
			},
			{
				en: 'Factory that selects the provider at run time',
				fr: "Fabrique qui choisit le fournisseur à l'exécution"
			},
			{
				en: 'No third-party dependency',
				fr: 'Aucune dépendance externe'
			},
			{
				en: 'Quality checks, tests and releases automated with GitHub Actions',
				fr: 'Contrôle qualité, tests et publication automatisés avec GitHub Actions'
			}
		],
		value: {
			en: 'A team can change or add a payment provider without rewriting its checkout code, and without importing a framework it does not need.',
			fr: "Une équipe peut changer ou ajouter un fournisseur de paiement sans réécrire son code d'encaissement, ni embarquer un framework dont elle n'a pas besoin."
		}
	},
	{
		slug: 'payme',
		title: 'Payme',
		description: {
			en: 'Payment platform for West African SMEs: payment links, invoices, online store and withdrawals.',
			fr: "Plateforme de paiement pour les PME d'Afrique de l'Ouest : liens de paiement, factures, boutique et retraits."
		},
		longDescription: {
			en: 'Payme lets a merchant get paid without building a website. They share a payment link or a QR code, send an invoice or open a small online store, then follow their sales and request withdrawals from one dashboard. The platform comes with a merchant space, an admin console, a public website and a mobile app.',
			fr: "Payme permet à un commerçant d'encaisser sans créer de site web. Il partage un lien de paiement ou un QR code, envoie une facture ou ouvre une petite boutique en ligne, puis suit ses ventes et demande ses retraits depuis un seul tableau de bord. La plateforme comprend un espace marchand, une console d'administration, un site public et une application mobile."
		},
		stack: [
			'Python',
			'FastAPI',
			'PostgreSQL',
			'Redis',
			'React',
			'MinIO',
			'ClamAV',
			'Kkiapay',
			'Flutter',
			'Docker'
		],
		featured: true,
		repo: { url: 'https://github.com/flavien-hugs/payme-backend', private: true },
		links: [
			{
				label: { en: 'Merchant space', fr: 'Espace marchand' },
				url: 'https://marchandpayme.creantiq.com',
				online: false
			},
			{
				label: { en: 'Admin console', fr: 'Console admin' },
				url: 'https://consolepayme.creantiq.com',
				online: false
			},
			{
				label: { en: 'Public website', fr: 'Site vitrine' },
				url: 'https://websitepayme.creantiq.com',
				online: false
			}
		],
		screenshots: [
			{
				name: 'dashboard',
				width: 1440,
				height: 900,
				alt: {
					en: 'Merchant dashboard with balance, daily sales and weekly activity',
					fr: 'Tableau de bord du marchand : solde, ventes du jour et activité de la semaine'
				}
			},
			{
				name: 'invoices',
				width: 1440,
				height: 900,
				alt: {
					en: 'Invoice list with amounts and payment status',
					fr: 'Liste des factures avec montants et statut de paiement'
				}
			},
			{
				name: 'store',
				width: 1440,
				height: 900,
				alt: {
					en: 'Product catalogue of the online store',
					fr: 'Catalogue des produits de la boutique en ligne'
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Payment links with QR codes, and a storefront with its own product catalogue',
				fr: 'Liens de paiement avec QR code, et boutique en ligne avec son catalogue'
			},
			{
				en: 'Business invoices in PDF, with payment reminders',
				fr: 'Factures professionnelles en PDF, avec relances'
			},
			{
				en: 'WhatsApp campaigns, referral programme and subscriptions',
				fr: 'Campagnes WhatsApp, parrainage et abonnements'
			},
			{
				en: 'Withdrawals, team members and two-factor authentication',
				fr: "Retraits, gestion d'équipe et double authentification"
			},
			{
				en: 'API keys and webhooks for merchants who want to integrate Payme',
				fr: 'Clés API et webhooks pour les marchands qui veulent intégrer Payme'
			}
		],
		architecture: [
			{
				en: 'Hexagonal backend, one module per business domain',
				fr: 'Backend hexagonal, un module par domaine métier'
			},
			{
				en: 'Adapter layer for payment operators, with Kkiapay connected first',
				fr: "Couche d'adaptateurs pour les opérateurs de paiement, Kkiapay étant le premier branché"
			},
			{
				en: 'Files stored in MinIO and scanned with ClamAV, background jobs in Redis',
				fr: 'Fichiers stockés dans MinIO et analysés par ClamAV, tâches de fond dans Redis'
			},
			{
				en: 'Audit log, rate limiting and more than 200 automated tests',
				fr: "Journal d'audit, limitation de débit et plus de 200 tests automatisés"
			}
		],
		value: {
			en: 'A small business gets its sales, invoicing and cash flow in one place, with nothing to install and no developer to hire.',
			fr: 'Une petite entreprise réunit ses ventes, sa facturation et sa trésorerie au même endroit, sans rien installer ni recruter de développeur.'
		},
		status: 'development'
	},
	{
		slug: 'oriens-engine',
		title: 'Oriens Engine',
		description: {
			en: 'School guidance engine that recommends study paths and explains why.',
			fr: "Moteur d'orientation scolaire qui recommande des filières et explique pourquoi."
		},
		longDescription: {
			en: "Oriens helps students in Côte d'Ivoire choose a path after lower secondary school or after the Baccalauréat. In four steps the student enters their level, grades, interests and constraints, and gets five recommended tracks with their strengths, their warning points and the schools that offer them.",
			fr: "Oriens aide les élèves de Côte d'Ivoire à choisir leur voie après la 3ème ou après le Bac. En quatre étapes, l'élève indique son niveau, ses notes, ses centres d'intérêt et ses contraintes, puis reçoit cinq filières recommandées avec leurs points forts, leurs points de vigilance et les écoles qui les proposent."
		},
		stack: ['Python', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'pandas', 'Next.js', 'React'],
		featured: true,
		repo: { url: 'https://github.com/flavien-hugs/oriens-backend', private: true },
		links: [
			{
				label: { en: 'Application', fr: 'Application' },
				url: 'https://oriens.flavienhugs.cc',
				online: false
			}
		],
		screenshots: [
			{
				name: 'result',
				width: 1440,
				height: 900,
				alt: {
					en: 'Guidance result: recommended track, score, careers and schools',
					fr: "Résultat d'orientation : filière recommandée, score, débouchés et écoles"
				}
			},
			{
				name: 'interests',
				width: 1440,
				height: 900,
				alt: {
					en: 'Step where the student selects their interests',
					fr: "Étape où l'élève choisit ses centres d'intérêt"
				}
			},
			{
				name: 'console',
				width: 1440,
				height: 900,
				alt: {
					en: 'Admin console with usage figures and model retraining',
					fr: "Console d'administration avec l'activité et le réentraînement du modèle"
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Two guided paths: after 3ème (lower secondary) and after the Baccalauréat',
				fr: 'Deux parcours guidés : après la 3ème et après le Bac'
			},
			{
				en: 'Top five tracks, each with a score, its strengths and its warning points',
				fr: 'Cinq filières classées, chacune avec un score, ses points forts et ses points de vigilance'
			},
			{
				en: 'Careers and schools listed for each track, with PDF export',
				fr: 'Débouchés et écoles indiqués pour chaque filière, avec export PDF'
			},
			{
				en: 'Admin console for tracks, schools, feedback and model retraining',
				fr: 'Console pour gérer filières, écoles, retours et réentraînement du modèle'
			},
			{
				en: 'Interface in French and English',
				fr: 'Interface en français et en anglais'
			}
		],
		architecture: [
			{
				en: 'Hybrid score: 75% explicit rules, 25% machine learning',
				fr: 'Score hybride : 75 % de règles explicites, 25 % de machine learning'
			},
			{
				en: 'Model retrained automatically every ten user reviews',
				fr: "Modèle réentraîné automatiquement tous les dix retours d'utilisateurs"
			},
			{
				en: 'Clean Architecture on the API side, Next.js on the interface side',
				fr: 'Clean Architecture côté API, Next.js côté interface'
			}
		],
		value: {
			en: 'The student gets a reasoned recommendation they can discuss with their family, not an unexplained score. Rules stay in charge while the model learns from real feedback.',
			fr: "L'élève reçoit une recommandation argumentée, à discuter en famille, et non une note sans explication. Les règles gardent la main pendant que le modèle apprend des retours."
		},
		status: 'development'
	},
	{
		slug: 'likya',
		title: 'Likya',
		description: {
			en: 'Health payment platform: providers, cash desks, wallet and medical fundraisers.',
			fr: 'Plateforme de paiement santé : prestataires, caisses, portefeuille et cagnottes médicales.'
		},
		longDescription: {
			en: 'Likya makes it easier to pay for healthcare in West Africa. Patients pay a clinic or a pharmacy from their wallet by scanning a QR code, or open a fundraiser to cover a treatment. Providers manage their cash desks and withdrawals, and administrators oversee the whole flow.',
			fr: "Likya facilite le paiement des soins en Afrique de l'Ouest. Le patient règle une clinique ou une pharmacie depuis son portefeuille en scannant un QR code, ou ouvre une cagnotte pour financer un traitement. Les prestataires gèrent leurs caisses et leurs retraits, et les administrateurs supervisent l'ensemble des flux."
		},
		stack: [
			'Python',
			'FastAPI',
			'PostgreSQL',
			'Celery',
			'React',
			'MinIO',
			'ClamAV',
			'Moneroo',
			'Kkiapay',
			'Flutter',
			'Docker'
		],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/likya-backend', private: true },
		links: [
			{
				label: { en: 'Admin console', fr: 'Console admin' },
				url: 'https://admin-console.demo.likya.pro',
				online: false
			},
			{
				label: { en: 'Provider console', fr: 'Console prestataire' },
				url: 'https://provider-console.demo.likya.pro',
				online: false
			},
			{
				label: { en: 'Public website', fr: 'Site vitrine' },
				url: 'https://website.demo.likya.pro',
				online: false
			}
		],
		screenshots: [
			{
				name: 'admin',
				width: 1440,
				height: 900,
				alt: {
					en: 'Likya admin dashboard',
					fr: "Tableau de bord d'administration de Likya"
				}
			},
			{
				name: 'payments',
				width: 1440,
				height: 900,
				alt: {
					en: 'Payments collected at the cash desks of care providers',
					fr: 'Paiements encaissés aux caisses des prestataires de soins'
				}
			},
			{
				name: 'providers',
				width: 1440,
				height: 900,
				alt: {
					en: 'List of registered care providers',
					fr: 'Liste des prestataires de soins inscrits'
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Patient wallet, QR code payment and PDF receipts',
				fr: 'Portefeuille patient, paiement par QR code et reçus PDF'
			},
			{
				en: 'Medical fundraisers open to donations',
				fr: 'Cagnottes médicales ouvertes aux dons'
			},
			{
				en: 'Providers, cash desks, cashiers and withdrawals',
				fr: 'Prestataires, caisses, caissiers et retraits'
			},
			{
				en: 'Reconciliation, anti-money-laundering alerts and audit log',
				fr: "Réconciliation, alertes anti-blanchiment et journal d'audit"
			}
		],
		architecture: [
			{
				en: 'Hexagonal backend with asynchronous PostgreSQL access',
				fr: 'Backend hexagonal avec accès PostgreSQL asynchrone'
			},
			{
				en: 'Access secured by one-time code, two-factor authentication, PIN and roles',
				fr: 'Accès sécurisés par code à usage unique, double authentification, code PIN et rôles'
			},
			{
				en: 'Payments and messages processed in the background with Celery',
				fr: 'Paiements et messages traités en arrière-plan avec Celery'
			},
			{
				en: 'Three React applications and a Flutter mobile app on one API, about 100 automated tests',
				fr: 'Trois applications React et une application mobile Flutter sur une même API, une centaine de tests automatisés'
			}
		],
		value: {
			en: 'Families can fund and pay for care remotely, the provider is paid through a traceable channel, and every movement of money can be audited.',
			fr: "Les proches peuvent financer et régler des soins à distance, le prestataire est payé par un canal traçable et chaque mouvement d'argent peut être contrôlé."
		},
		status: 'development'
	},
	{
		slug: 'paylink',
		title: 'PayLink',
		description: {
			en: 'Online payment page that schools, associations and shops can use under their own name.',
			fr: 'Page de paiement en ligne que les écoles, associations et commerces utilisent à leur nom.'
		},
		longDescription: {
			en: 'PayLink gives each organisation its own payment page, with its logo, its colours and a free or fixed amount. The payer settles through Kkiapay, a mobile money payment aggregator. The organisation follows its payments, statistics and exports in a back office.',
			fr: "PayLink donne à chaque organisation sa page de paiement, avec son logo, ses couleurs et un montant libre ou fixe. Le payeur règle avec Kkiapay, agrégateur de paiement mobile money. L'organisation suit ses encaissements, ses statistiques et ses exports dans un back-office."
		},
		stack: ['Python', 'FastAPI', 'PostgreSQL', 'SvelteKit', 'Kkiapay', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/paylink', private: true },
		screenshots: [
			{
				name: 'payment',
				width: 1440,
				height: 900,
				alt: {
					en: 'Payment page customised for an organisation',
					fr: 'Page de paiement personnalisée pour une organisation'
				}
			},
			{
				name: 'admin',
				width: 1440,
				height: 900,
				alt: {
					en: 'PayLink back office dashboard',
					fr: 'Tableau de bord du back-office PayLink'
				}
			},
			{
				name: 'transactions',
				width: 1440,
				height: 900,
				alt: {
					en: 'Transaction tracking with status and export',
					fr: 'Suivi des transactions avec statut et export'
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'One payment page per organisation, with a free or fixed amount',
				fr: 'Une page de paiement par organisation, à montant libre ou fixe'
			},
			{
				en: 'Back office with transactions, statistics, reconciliation and export',
				fr: 'Back-office avec transactions, statistiques, réconciliation et export'
			},
			{
				en: 'Separate space for the managers of each organisation',
				fr: 'Espace séparé pour les gestionnaires de chaque organisation'
			},
			{
				en: 'Plans and subscriptions',
				fr: 'Forfaits et abonnements'
			}
		],
		architecture: [
			{
				en: 'Each payment checked with Kkiapay on the server: the browser is never trusted',
				fr: 'Chaque paiement vérifié auprès de Kkiapay côté serveur, sans jamais se fier au navigateur'
			},
			{
				en: 'Encrypted payment keys, rate limiting and audit log',
				fr: "Clés de paiement chiffrées, limitation de débit et journal d'audit"
			},
			{
				en: 'Hexagonal backend, three SvelteKit interfaces and about 110 tests',
				fr: 'Backend hexagonal, trois interfaces SvelteKit et environ 110 tests'
			}
		],
		value: {
			en: 'An organisation can collect school fees, dues or donations online without writing code, and knows exactly which payments are confirmed.',
			fr: 'Une organisation encaisse scolarités, cotisations ou dons en ligne sans écrire de code, et sait exactement quels paiements sont confirmés.'
		}
	},
	{
		slug: 'caas-checkout',
		title: 'CaaS — Checkout-as-a-Service',
		description: {
			en: 'Sales page builder with built-in mobile money payment, for digital sellers.',
			fr: 'Créateur de pages de vente avec paiement mobile money intégré, pour vendeurs digitaux.'
		},
		longDescription: {
			en: 'CaaS lets people who sell courses, webinars or digital products build a sales page block by block and get paid on the same page. The dashboard then tracks transactions, the team and the configuration.',
			fr: "CaaS permet à ceux qui vendent des formations, des webinaires ou des produits numériques de composer une page de vente bloc par bloc et d'encaisser sur cette même page. Le tableau de bord suit ensuite les transactions, l'équipe et la configuration."
		},
		stack: [
			'Python',
			'FastAPI',
			'PostgreSQL',
			'Redis',
			'Celery',
			'SvelteKit',
			'Tailwind CSS',
			'Kkiapay',
			'Docker'
		],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/caas', private: false },
		screenshots: [
			{
				name: 'builder',
				width: 1440,
				height: 900,
				alt: {
					en: 'Block-based sales page editor',
					fr: 'Éditeur de page de vente par blocs'
				}
			},
			{
				name: 'public-page',
				width: 1440,
				height: 900,
				alt: {
					en: 'Published sales page as seen by a customer',
					fr: 'Page de vente publiée, vue par un client'
				}
			},
			{
				name: 'transactions',
				width: 1440,
				height: 900,
				alt: {
					en: 'Transaction list with search, filters and export',
					fr: 'Liste des transactions avec recherche, filtres et export'
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Page editor with ready-made blocks: hero, features, FAQ, image, payment form',
				fr: 'Éditeur de pages avec blocs prêts à l’emploi : accroche, atouts, FAQ, image, formulaire de paiement'
			},
			{
				en: 'Mobile money payment with Kkiapay; CinetPay planned',
				fr: 'Paiement mobile money avec Kkiapay ; CinetPay prévu'
			},
			{
				en: 'Transactions with search, filters, reconciliation and Excel export',
				fr: 'Transactions avec recherche, filtres, réconciliation et export Excel'
			},
			{
				en: 'Four access levels for the team',
				fr: "Quatre niveaux d'accès pour l'équipe"
			}
		],
		architecture: [
			{
				en: 'Hexagonal core: a payment provider plugs in as an adapter',
				fr: 'Cœur hexagonal : un fournisseur de paiement se branche comme un adaptateur'
			},
			{
				en: 'FastAPI backend and SvelteKit frontend in a single repository',
				fr: 'Backend FastAPI et frontend SvelteKit dans un même dépôt'
			},
			{
				en: 'Background tasks with Celery and Redis, encrypted configuration',
				fr: 'Tâches de fond avec Celery et Redis, configuration chiffrée'
			},
			{
				en: 'About 100 automated tests',
				fr: 'Une centaine de tests automatisés'
			}
		],
		value: {
			en: 'A seller goes from an idea to a page that takes payments without a developer and without stitching several tools together.',
			fr: "Un vendeur passe de l'idée à une page qui encaisse, sans développeur et sans assembler plusieurs outils."
		},
		status: 'development'
	},
	{
		slug: 'laregina-marketplace',
		title: 'LaRegina Marketplace',
		description: {
			en: 'Multi-vendor marketplace: shops, catalogue, orders and online payment.',
			fr: 'Place de marché multi-vendeurs : boutiques, catalogue, commandes et paiement en ligne.'
		},
		longDescription: {
			en: 'LaRegina is a marketplace where each seller opens a shop, publishes products and handles orders, while customers compare, order and pay online or on delivery. The application covers the whole journey, from the catalogue to the seller dashboard.',
			fr: "LaRegina est une place de marché où chaque vendeur ouvre sa boutique, publie ses produits et traite ses commandes, pendant que les clients comparent, commandent et paient en ligne ou à la livraison. L'application couvre tout le parcours, du catalogue au tableau de bord vendeur."
		},
		stack: ['Python', 'Django', 'PostgreSQL', 'Celery', 'Redis', 'CinetPay'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/laregina-marketplace', private: false },
		screenshots: [
			{
				name: 'home',
				width: 1440,
				height: 692,
				alt: {
					en: 'Marketplace home page with categories and most requested products',
					fr: "Page d'accueil de la place de marché : catégories et produits les plus demandés"
				}
			}
		],
		features: [
			{
				en: 'Seller space: shop, products, variants, images and orders',
				fr: 'Espace vendeur : boutique, produits, variantes, images et commandes'
			},
			{
				en: 'Nested categories, search, customer reviews and recommendations',
				fr: 'Catégories imbriquées, recherche, avis clients et recommandations'
			},
			{
				en: 'Cart, vouchers and promotional campaigns',
				fr: "Panier, bons d'achat et campagnes promotionnelles"
			},
			{
				en: 'Online payment with CinetPay or cash on delivery',
				fr: 'Paiement en ligne avec CinetPay ou à la livraison'
			}
		],
		architecture: [
			{
				en: 'Django application split by domain: catalogue, cart, checkout, reviews, search',
				fr: 'Application Django découpée par domaine : catalogue, panier, commande, avis, recherche'
			},
			{
				en: 'Order SMS sent in the background with Celery',
				fr: 'SMS de commande envoyés en arrière-plan avec Celery'
			},
			{
				en: 'Redis cache and installable web app (PWA)',
				fr: 'Cache Redis et application web installable (PWA)'
			}
		],
		value: {
			en: 'Independent sellers share one storefront, one payment system and one audience instead of each paying for their own site.',
			fr: 'Des vendeurs indépendants partagent une vitrine, un paiement et une audience, au lieu de financer chacun leur site.'
		}
	},
	{
		slug: 'venone-crm',
		title: 'Venone CRM',
		description: {
			en: 'Rental management for estate agencies: properties, tenants, rents and payments.',
			fr: 'Gestion locative pour agences immobilières : biens, locataires, loyers et paiements.'
		},
		longDescription: {
			en: 'Venone CRM replaces the spreadsheets of an estate agency. The agency records its owners, properties and tenants, tracks the rents received and those that are late, and sees its activity on a dashboard.',
			fr: "Venone CRM remplace les tableurs d'une agence immobilière. L'agence enregistre ses bailleurs, ses biens et ses locataires, suit les loyers reçus et ceux en retard, et visualise son activité sur un tableau de bord."
		},
		stack: [
			'Python',
			'Flask',
			'PostgreSQL',
			'SQLAlchemy',
			'HTMX',
			'Bootstrap',
			'Celery',
			'Redis',
			'CinetPay',
			'Docker'
		],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/venone-crm', private: false },
		links: [
			{
				label: { en: 'Application', fr: 'Application' },
				url: 'https://venonedash.flavienhugs.cc',
				online: false
			}
		],
		screenshots: [
			{
				name: 'dashboard',
				width: 1440,
				height: 900,
				alt: {
					en: 'Agency dashboard: payments, properties, tenants and rent trend',
					fr: "Tableau de bord de l'agence : paiements, biens, locataires et évolution des loyers"
				}
			},
			{
				name: 'properties',
				width: 1440,
				height: 900,
				alt: {
					en: 'Property list with tenant, rent and availability',
					fr: 'Liste des biens avec locataire, loyer et disponibilité'
				}
			},
			{
				name: 'tenants',
				width: 1440,
				height: 900,
				alt: {
					en: 'Tenant list of the agency',
					fr: "Liste des locataires de l'agence"
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Owners, properties and tenants in one place',
				fr: 'Bailleurs, biens et locataires réunis au même endroit'
			},
			{
				en: 'Rent tracking, SMS reminders and online payment',
				fr: 'Suivi des loyers, relances par SMS et paiement en ligne'
			},
			{
				en: 'Withdrawal requests and CSV export',
				fr: 'Demandes de retrait et export CSV'
			},
			{
				en: 'Dashboard with rent trends and occupancy',
				fr: "Tableau de bord avec l'évolution des loyers et l'occupation"
			}
		],
		architecture: [
			{
				en: 'Server-rendered Flask pages, made interactive with HTMX',
				fr: 'Pages Flask rendues côté serveur et rendues interactives avec HTMX'
			},
			{
				en: 'Scheduled reminders with Celery and Redis',
				fr: 'Relances planifiées avec Celery et Redis'
			},
			{
				en: 'Versioned PostgreSQL schema (Alembic) and administrator and staff roles',
				fr: 'Schéma PostgreSQL versionné (Alembic), rôles administrateur et personnel'
			}
		],
		value: {
			en: 'The agency knows at any time who has paid, who is late and which properties are free, and stops chasing rents by hand.',
			fr: "L'agence sait à tout moment qui a payé, qui est en retard et quels biens sont libres, et ne relance plus ses locataires à la main."
		},
		status: 'production'
	},
	{
		slug: 'venone-web',
		title: { en: 'Venone (Website)', fr: 'Venone (Site web)' },
		description: {
			en: 'Public website of Venone: offer, pricing, articles and available properties.',
			fr: 'Site public de Venone : offre, tarifs, articles et biens disponibles.'
		},
		longDescription: {
			en: 'This is the storefront of Venone CRM. It presents the product to estate agencies, details the pricing and displays the properties currently available for rent.',
			fr: "C'est la vitrine de Venone CRM. Elle présente le produit aux agences immobilières, détaille les tarifs et affiche les biens disponibles à la location."
		},
		stack: ['Python', 'Flask', 'Jinja2', 'Bootstrap', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/venone-web', private: false },
		links: [
			{
				label: { en: 'Website', fr: 'Site web' },
				url: 'https://venoneweb.flavienhugs.cc',
				online: false
			}
		],
		screenshots: [
			{
				name: 'home',
				width: 1440,
				height: 900,
				alt: {
					en: 'Home page of the Venone website',
					fr: "Page d'accueil du site Venone"
				}
			}
		],
		features: [
			{
				en: 'Presentation of the offer and pricing',
				fr: "Présentation de l'offre et des tarifs"
			},
			{
				en: 'Available properties listed from the Venone service',
				fr: 'Biens disponibles affichés depuis le service Venone'
			},
			{
				en: 'Content pages written in Markdown',
				fr: 'Pages de contenu rédigées en Markdown'
			}
		],
		architecture: [
			{
				en: 'Lightweight Flask site, without a database',
				fr: 'Site Flask léger, sans base de données'
			},
			{
				en: 'Sitemap generated automatically for search engines',
				fr: 'Plan du site généré automatiquement pour les moteurs de recherche'
			},
			{
				en: 'Minified pages and Docker deployment',
				fr: 'Pages minifiées et déploiement Docker'
			}
		],
		value: {
			en: 'The team updates its content by editing a text file, and visitors always see the properties that are really available.',
			fr: "L'équipe met à jour ses contenus en modifiant un simple fichier texte, et les visiteurs voient les biens réellement disponibles."
		},
		status: 'production'
	},
	{
		slug: 'vigie',
		title: 'Vigie',
		description: {
			en: 'News monitoring tool that sends a daily digest sorted by topic.',
			fr: 'Outil de veille qui envoie chaque jour un résumé classé par thème.'
		},
		longDescription: {
			en: "Vigie collects news from several sources, removes duplicates, sorts it by topic and sends a single daily digest. It is set up to follow Côte d'Ivoire: business, agriculture, education, health and economy, plus a radar for job opportunities that are never advertised.",
			fr: "Vigie collecte l'actualité de plusieurs sources, retire les doublons, la classe par thème et envoie un seul résumé par jour. L'outil est configuré pour la Côte d'Ivoire : business, agriculture, éducation, santé et économie, avec un radar des offres d'emploi jamais publiées."
		},
		stack: ['Python', 'SQLite', 'Beautiful Soup', 'feedparser', 'Poetry'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/vigie', private: false },
		screenshots: [
			{
				name: 'digest',
				width: 1100,
				height: 690,
				alt: {
					en: 'Digest produced by Vigie, sorted by topic',
					fr: 'Résumé produit par Vigie, classé par thème'
				}
			}
		],
		features: [
			{
				en: 'Collection from RSS feeds, JSON APIs and web pages',
				fr: 'Collecte depuis des flux RSS, des API JSON et des pages web'
			},
			{
				en: 'Automatic sorting by topic and duplicate removal',
				fr: 'Classement automatique par thème et suppression des doublons'
			},
			{
				en: 'Digest by email, with an optional SMS version',
				fr: 'Résumé par e-mail, avec une version SMS en option'
			},
			{
				en: '"Hidden jobs" radar based on weak signals in the news',
				fr: "Radar « emploi caché » fondé sur les signaux faibles de l'actualité"
			}
		],
		architecture: [
			{
				en: 'Collection and sending separated by a SQLite database',
				fr: 'Collecte et envoi séparés par une base SQLite'
			},
			{
				en: 'Sources and topics described in a YAML file',
				fr: 'Sources et thèmes décrits dans un fichier YAML'
			},
			{
				en: 'Command-line tool that can be scheduled, with 23 tests',
				fr: 'Outil en ligne de commande planifiable, avec 23 tests'
			}
		],
		value: {
			en: 'One email replaces a daily round of news websites, and a new source is added without touching the code.',
			fr: "Un seul e-mail remplace la tournée quotidienne des sites d'actualité, et une source s'ajoute sans toucher au code."
		}
	},
	{
		slug: 'auth-microservice',
		title: 'Auth Microservice',
		description: {
			en: 'Authentication and access rights service, shared by several applications.',
			fr: "Service d'authentification et de gestion des droits, partagé par plusieurs applications."
		},
		longDescription: {
			en: 'This service handles sign-up, login, roles and permissions so that each application does not have to. The identity provider can be the built-in one, Firebase or Supabase, without changing the applications that use it.',
			fr: "Ce service prend en charge l'inscription, la connexion, les rôles et les permissions, pour que chaque application n'ait pas à le refaire. L'identité peut être gérée en interne, par Firebase ou par Supabase, sans modifier les applications qui l'utilisent."
		},
		stack: [
			'Python',
			'FastAPI',
			'MongoDB',
			'Beanie',
			'Redis',
			'Firebase',
			'Supabase',
			'Consul',
			'Sentry',
			'Docker'
		],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/ms-oauth', private: true },
		screenshots: [
			{
				name: 'api',
				width: 1280,
				height: 800,
				alt: {
					en: 'API documentation: sign-up, tokens, access check and password reset',
					fr: "Documentation de l'API : inscription, jetons, contrôle d'accès et mot de passe"
				}
			}
		],
		features: [
			{
				en: 'Sign-up, login, token renewal, logout and password reset',
				fr: 'Inscription, connexion, renouvellement des jetons, déconnexion et réinitialisation du mot de passe'
			},
			{
				en: 'Users, roles and permissions, with account suspension',
				fr: 'Utilisateurs, rôles et permissions, avec suspension de compte'
			},
			{
				en: 'Access check that other services can call',
				fr: "Contrôle d'accès interrogeable par les autres services"
			}
		],
		architecture: [
			{
				en: 'Three interchangeable identity providers: built-in JWT, Firebase, Supabase',
				fr: "Trois fournisseurs d'identité interchangeables : JWT interne, Firebase, Supabase"
			},
			{
				en: 'Signed tokens that other services verify with a public key (JWKS)',
				fr: 'Jetons signés, vérifiables par les autres services avec une clé publique (JWKS)'
			},
			{
				en: 'Redis cache, service discovery with Consul, error tracking with Sentry',
				fr: 'Cache Redis, découverte de services avec Consul, suivi des erreurs avec Sentry'
			},
			{
				en: '65 automated tests',
				fr: '65 tests automatisés'
			}
		],
		value: {
			en: 'Security rules live in one place. A new application plugs into it instead of rebuilding accounts and permissions.',
			fr: "Les règles de sécurité vivent à un seul endroit. Une nouvelle application s'y branche au lieu de refaire comptes et permissions."
		},
		status: 'production'
	},
	{
		slug: 'customer-feedback-api',
		title: 'Customer Feedback API',
		description: {
			en: 'Satisfaction survey API with NPS, sentiment analysis and exports.',
			fr: "API d'enquêtes de satisfaction avec NPS, analyse de sentiment et exports."
		},
		longDescription: {
			en: 'This API creates satisfaction surveys, sends them by web, email or SMS, and turns the answers into indicators. Comments are analysed by a language model to identify whether the customer is satisfied.',
			fr: 'Cette API crée des enquêtes de satisfaction, les diffuse par le web, par e-mail ou par SMS, et transforme les réponses en indicateurs. Les commentaires sont analysés par un modèle de langage pour savoir si le client est satisfait.'
		},
		stack: ['Python', 'FastAPI', 'SQLAlchemy', 'OpenAI API', 'pytest'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/ms-feedbacks', private: false },
		screenshots: [
			{
				name: 'api',
				width: 1440,
				height: 900,
				alt: {
					en: 'Interactive documentation of the feedback API',
					fr: "Documentation interactive de l'API de retours clients"
				}
			}
		],
		features: [
			{
				en: 'NPS, CSAT or custom surveys',
				fr: 'Enquêtes NPS, CSAT ou personnalisées'
			},
			{
				en: 'Distribution by web link, email or SMS',
				fr: 'Diffusion par lien web, e-mail ou SMS'
			},
			{
				en: 'Sentiment analysis of comments',
				fr: 'Analyse de sentiment des commentaires'
			},
			{
				en: 'Dashboard and export to CSV, JSON and PDF',
				fr: 'Tableau de bord et export CSV, JSON et PDF'
			}
		],
		architecture: [
			{
				en: 'SOLID principles applied layer by layer: domain, application, infrastructure',
				fr: 'Principes SOLID appliqués couche par couche : domaine, application, infrastructure'
			},
			{
				en: 'Interchangeable database: PostgreSQL, MySQL or SQLite',
				fr: 'Base de données interchangeable : PostgreSQL, MySQL ou SQLite'
			},
			{
				en: 'Business rules tested independently of the framework',
				fr: 'Règles métier testées indépendamment du framework'
			}
		],
		value: {
			en: 'A company moves from scattered comments to a score it can follow over time, and can connect the API to its existing tools.',
			fr: 'Une entreprise passe de commentaires éparpillés à un score suivi dans le temps, et peut relier l’API à ses outils existants.'
		}
	},
	{
		slug: 'sfs-file-storage',
		title: 'SFS — Simple File Storage',
		description: {
			en: 'File storage service with public, private or temporary access.',
			fr: 'Service de stockage de fichiers avec accès public, privé ou temporaire.'
		},
		longDescription: {
			en: 'SFS receives, stores and serves the files of several applications through one API. Each file is public or private, and can expire after a set time.',
			fr: 'SFS reçoit, conserve et distribue les fichiers de plusieurs applications à travers une seule API. Chaque fichier est public ou privé, et peut expirer après un délai choisi.'
		},
		stack: ['Python', 'FastAPI', 'MongoDB', 'MinIO', 'Redis', 'Consul', 'Sentry', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/sfs', private: true },
		screenshots: [
			{
				name: 'api',
				width: 1280,
				height: 800,
				alt: {
					en: 'API documentation: buckets and media files',
					fr: "Documentation de l'API : espaces de stockage et fichiers"
				}
			}
		],
		features: [
			{
				en: 'Upload, listing, download and deletion of files',
				fr: 'Envoi, liste, téléchargement et suppression de fichiers'
			},
			{
				en: 'Public or private files, with an optional lifetime in minutes',
				fr: 'Fichiers publics ou privés, avec une durée de vie optionnelle en minutes'
			},
			{
				en: 'Files organised in separate storage areas (buckets)',
				fr: 'Fichiers rangés dans des espaces de stockage distincts (buckets)'
			}
		],
		architecture: [
			{
				en: 'Files in MinIO (S3-compatible), descriptions in MongoDB',
				fr: 'Fichiers dans MinIO (compatible S3), descriptions dans MongoDB'
			},
			{
				en: 'Permission check on each action',
				fr: 'Contrôle des permissions à chaque action'
			},
			{
				en: 'Service discovery with Consul, error tracking with Sentry, 20 tests',
				fr: 'Découverte de services avec Consul, suivi des erreurs avec Sentry, 20 tests'
			}
		],
		value: {
			en: 'Applications no longer handle files themselves, and the storage can move from a private server to Amazon S3 without changing them.',
			fr: "Les applications n'ont plus à gérer les fichiers elles-mêmes, et le stockage peut passer d'un serveur privé à Amazon S3 sans les modifier."
		}
	},
	{
		slug: 'digital-wallet-api',
		title: 'Digital Wallet API',
		description: {
			en: 'Wallet service that opens and closes wallets along with user accounts.',
			fr: 'Service de portefeuilles qui les ouvre et les ferme en même temps que les comptes.'
		},
		longDescription: {
			en: 'This service manages the life cycle of digital wallets. A wallet is created as soon as a user signs up, can be suspended by an administrator, and is deactivated when the account is deleted. Deposits, withdrawals and transfers are the next step.',
			fr: "Ce service gère le cycle de vie des portefeuilles numériques. Un portefeuille est créé dès l'inscription d'un utilisateur, peut être suspendu par un administrateur et est désactivé à la suppression du compte. Les dépôts, retraits et transferts constituent la prochaine étape."
		},
		stack: ['Python', 'FastAPI', 'MongoDB', 'Beanie', 'Redis', 'Consul', 'Sentry', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/ms-wallet', private: true },
		screenshots: [
			{
				name: 'api',
				width: 1280,
				height: 800,
				alt: {
					en: 'API documentation: user wallet and administration',
					fr: "Documentation de l'API : portefeuille de l'utilisateur et administration"
				}
			}
		],
		features: [
			{
				en: 'Wallet created automatically for each new user',
				fr: 'Portefeuille créé automatiquement pour chaque nouvel utilisateur'
			},
			{
				en: 'Each user can view their own wallet',
				fr: 'Consultation de son portefeuille par chaque utilisateur'
			},
			{
				en: 'Administration: list, filters, detail and status change',
				fr: 'Administration : liste, filtres, détail et changement de statut'
			}
		],
		architecture: [
			{
				en: 'Driven by user account events, without direct coupling',
				fr: 'Piloté par les événements des comptes utilisateurs, sans couplage direct'
			},
			{
				en: 'Asynchronous data access with Beanie and MongoDB',
				fr: 'Accès asynchrone aux données avec Beanie et MongoDB'
			},
			{
				en: 'Service discovery with Consul, error tracking with Sentry',
				fr: 'Découverte de services avec Consul, suivi des erreurs avec Sentry'
			}
		],
		value: {
			en: 'No user is left without a wallet and no wallet outlives its owner: the link with accounts does not depend on manual work.',
			fr: "Aucun utilisateur ne reste sans portefeuille et aucun portefeuille ne survit à son titulaire : le lien avec les comptes ne dépend d'aucune opération manuelle."
		},
		status: 'development'
	},
	{
		slug: 'kareeba-microservices',
		title: 'Kareeba Backend (Microservices)',
		description: {
			en: 'Marketplace backend split into four services: accounts, login, catalogue and addresses.',
			fr: 'Backend de place de marché découpé en quatre services : comptes, connexion, catalogue et adresses.'
		},
		longDescription: {
			en: 'Kareeba is the backend of an online marketplace. Accounts, authentication, catalogue and addresses are four separate services, each with its own API, started from the same command line.',
			fr: "Kareeba est le backend d'une place de marché en ligne. Comptes, authentification, catalogue et adresses sont quatre services distincts, chacun avec son API, lancés depuis une même ligne de commande."
		},
		stack: ['Python', 'FastAPI', 'MongoDB', 'Beanie', 'Redis', 'Typer', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/kareeba-backend', private: false },
		screenshots: [
			{
				name: 'catalogue-api',
				width: 1280,
				height: 800,
				alt: {
					en: 'Catalogue service API: categories and products',
					fr: 'API du service catalogue : catégories et produits'
				}
			},
			{
				name: 'auth-api',
				width: 1280,
				height: 800,
				alt: {
					en: 'Authentication service API',
					fr: "API du service d'authentification"
				}
			}
		],
		features: [
			{
				en: 'Stores, products, variants, categories, tags and comments',
				fr: 'Boutiques, produits, variantes, catégories, étiquettes et commentaires'
			},
			{
				en: 'Sign-up with email confirmation and password reset',
				fr: 'Inscription avec confirmation par e-mail et réinitialisation du mot de passe'
			},
			{
				en: 'Customer, staff and administrator accounts',
				fr: 'Comptes client, personnel et administrateur'
			},
			{
				en: 'Billing and shipping addresses',
				fr: 'Adresses de facturation et de livraison'
			}
		],
		architecture: [
			{
				en: 'Four independent FastAPI services, about 70 routes in total',
				fr: 'Quatre services FastAPI indépendants, environ 70 routes au total'
			},
			{
				en: 'A single command-line tool to start each service',
				fr: 'Un seul outil en ligne de commande pour lancer chaque service'
			},
			{
				en: 'MongoDB with Beanie, all run with Docker Compose',
				fr: "MongoDB avec Beanie, l'ensemble lancé avec Docker Compose"
			}
		],
		value: {
			en: 'Each part of the marketplace can evolve, be deployed and scale on its own, for example the catalogue during a sale.',
			fr: 'Chaque partie de la place de marché peut évoluer, être déployée et monter en charge seule, par exemple le catalogue pendant des soldes.'
		}
	},
	{
		slug: 'django-ninja-keycloak',
		title: 'Django Ninja + Keycloak',
		description: {
			en: 'User management API connected to Keycloak, the open source identity server.',
			fr: "API de gestion des utilisateurs reliée à Keycloak, le serveur d'identité open source."
		},
		longDescription: {
			en: 'A reference project that shows how to plug a Django API into Keycloak. User accounts stay in Keycloak, and the API exposes creation, login, search, update and deletion in a simple form.',
			fr: "Projet de référence qui montre comment relier une API Django à Keycloak. Les comptes restent dans Keycloak, et l'API en expose la création, la connexion, la consultation, la modification et la suppression sous une forme simple."
		},
		stack: ['Python', 'Django', 'Django Ninja', 'Keycloak', 'PostgreSQL', 'Docker'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/djn-keycloak', private: false },
		screenshots: [
			{
				name: 'api',
				width: 1280,
				height: 800,
				alt: {
					en: 'Interactive documentation of the user API',
					fr: "Documentation interactive de l'API des utilisateurs"
				}
			}
		],
		features: [
			{
				en: 'Create, view, update and delete users stored in Keycloak',
				fr: 'Création, consultation, modification et suppression des utilisateurs dans Keycloak'
			},
			{
				en: 'Login that returns Keycloak tokens',
				fr: 'Connexion qui renvoie les jetons Keycloak'
			},
			{
				en: 'Paginated list limited to the users of the application',
				fr: "Liste paginée, limitée aux utilisateurs de l'application"
			}
		],
		architecture: [
			{
				en: 'Typed API with Django Ninja and automatic documentation',
				fr: 'API typée avec Django Ninja et documentation automatique'
			},
			{
				en: 'Automatic reconnection to the Keycloak administration',
				fr: "Reconnexion automatique à l'administration Keycloak"
			},
			{
				en: 'Full environment started with Docker Compose',
				fr: 'Environnement complet lancé avec Docker Compose'
			}
		],
		value: {
			en: 'A reusable starting point for teams that want to centralise their accounts without giving up Django.',
			fr: 'Un point de départ réutilisable pour les équipes qui veulent centraliser leurs comptes sans renoncer à Django.'
		}
	},
	{
		slug: 'auction-api-architecture',
		title: { en: 'Auctions (Clean Architecture)', fr: 'Enchères (Clean Architecture)' },
		description: {
			en: 'Auction business logic, written with tests first and independent of any framework.',
			fr: "Logique métier d'un système d'enchères, pilotée par les tests et indépendante du framework."
		},
		longDescription: {
			en: 'An exercise in Clean Architecture on a concrete case: placing a bid. The rules are written and tested on their own, then connected to storage. The same code runs on an in-memory database or on MongoDB.',
			fr: 'Exercice de Clean Architecture sur un cas concret : déposer une enchère. Les règles sont écrites et testées seules, puis reliées au stockage. Le même code fonctionne avec une base en mémoire ou avec MongoDB.'
		},
		stack: ['Python', 'MongoDB', 'Beanie', 'pytest', 'Docker'],
		featured: false,
		repo: {
			url: 'https://github.com/flavien-hugs/fastapi-clean-architecture',
			private: false
		},
		screenshots: [
			{
				name: 'tests',
				width: 768,
				height: 480,
				alt: {
					en: 'Result of the five business rule tests, all passing',
					fr: 'Résultat des cinq tests des règles métier, tous réussis'
				}
			}
		],
		features: [
			{
				en: 'Bid accepted only if the auction exists and is active',
				fr: "Enchère acceptée seulement si la vente existe et qu'elle est active"
			},
			{
				en: 'Bid rejected if it is below the starting price or the highest bid',
				fr: 'Enchère refusée si elle est inférieure au prix de départ ou à la meilleure offre'
			},
			{
				en: 'Each rule covered by a dedicated test',
				fr: 'Chaque règle couverte par un test dédié'
			}
		],
		architecture: [
			{
				en: 'Entities and use cases without any technical dependency',
				fr: "Entités et cas d'utilisation sans dépendance technique"
			},
			{
				en: 'Storage behind an interface: in memory for tests, MongoDB for real use',
				fr: "Stockage derrière une interface : en mémoire pour les tests, MongoDB pour l'usage réel"
			}
		],
		value: {
			en: 'It shows my method: secure the business rules first, then choose the tools. Changing the database does not touch the rules.',
			fr: "Il montre ma méthode : sécuriser d'abord les règles métier, choisir les outils ensuite. Changer de base de données ne touche pas aux règles."
		}
	},
	{
		slug: 'kozondjango',
		title: 'KozonDjango',
		description: {
			en: 'Discussion forum with topics, replies and member accounts.',
			fr: 'Forum de discussion avec sujets, réponses et comptes membres.'
		},
		longDescription: {
			en: 'A complete forum, built in 2020 to master Django. Members open topics in themed boards, reply, edit their messages and manage their account.',
			fr: 'Un forum complet, réalisé en 2020 pour maîtriser Django. Les membres ouvrent des sujets dans des espaces thématiques, répondent, modifient leurs messages et gèrent leur compte.'
		},
		stack: ['Python', 'Django', 'Bootstrap', 'SQLite'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/kozondjango', private: false },
		screenshots: [
			{
				name: 'boards',
				width: 1280,
				height: 800,
				alt: {
					en: 'Forum home page with themed boards',
					fr: "Page d'accueil du forum avec les espaces thématiques"
				}
			},
			{
				name: 'topics',
				width: 1280,
				height: 800,
				alt: {
					en: 'Topic list of a board with replies and views',
					fr: "Liste des sujets d'un espace, avec réponses et vues"
				}
			}
		],
		sampleData: true,
		features: [
			{
				en: 'Themed boards, topics and paginated replies',
				fr: 'Espaces thématiques, sujets et réponses paginées'
			},
			{
				en: 'Messages in Markdown that their author can edit',
				fr: 'Messages en Markdown, modifiables par leur auteur'
			},
			{
				en: 'Sign-up, login and password reset by email',
				fr: 'Inscription, connexion et réinitialisation du mot de passe par e-mail'
			}
		],
		architecture: [
			{
				en: 'Server-rendered Django views, forms and templates',
				fr: 'Vues, formulaires et gabarits Django rendus côté serveur'
			},
			{
				en: 'Passwords hashed with Argon2',
				fr: 'Mots de passe hachés avec Argon2'
			}
		],
		value: {
			en: 'A learning project taken all the way to a usable application, accounts and security included.',
			fr: "Un projet d'apprentissage mené jusqu'à une application utilisable, comptes et sécurité compris."
		}
	},
	{
		slug: 'comet-game-pygame',
		title: 'Comet Game',
		description: {
			en: 'Arcade shooter with monsters, health bars and comet showers.',
			fr: "Jeu d'arcade avec monstres, barres de vie et pluies de comètes."
		},
		longDescription: {
			en: 'The player pushes back waves of monsters and dodges a shower of comets that is triggered as the game goes on. I developed it from a Graven tutorial to practise object-oriented programming.',
			fr: "Le joueur repousse des vagues de monstres et évite une pluie de comètes qui se déclenche en cours de partie. Je l'ai développé à partir d'un tutoriel de Graven pour pratiquer la programmation orientée objet."
		},
		stack: ['Python', 'Pygame'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/commet-game', private: false },
		screenshots: [
			{
				name: 'gameplay',
				width: 1080,
				height: 700,
				alt: {
					en: 'Game in progress: the player faces two monsters',
					fr: 'Partie en cours : le joueur affronte deux monstres'
				}
			},
			{
				name: 'menu',
				width: 1080,
				height: 700,
				alt: {
					en: 'Title screen of the game',
					fr: "Écran d'accueil du jeu"
				}
			}
		],
		features: [
			{
				en: 'Two types of monsters, projectiles and health bars',
				fr: 'Deux types de monstres, des projectiles et des barres de vie'
			},
			{
				en: 'Comet shower triggered by a gauge',
				fr: 'Pluie de comètes déclenchée par une jauge'
			},
			{
				en: 'Score and sound effects',
				fr: 'Score et effets sonores'
			}
		],
		architecture: [
			{
				en: 'One class per game element: player, weapon, monster, comet',
				fr: 'Une classe par élément du jeu : joueur, arme, monstre, comète'
			},
			{
				en: 'Collisions and animations handled with Pygame sprites',
				fr: 'Collisions et animations gérées avec les sprites Pygame'
			}
		],
		value: {
			en: 'A playful way to work on object-oriented design, the game loop and real-time events.',
			fr: 'Une façon ludique de travailler la conception objet, la boucle de jeu et les événements en temps réel.'
		}
	},
	{
		slug: 'mp3music-player',
		title: 'Python MP3 Player',
		description: {
			en: 'Desktop music player with a playlist and a small beat maker.',
			fr: 'Lecteur de musique de bureau avec liste de lecture et petite boîte à rythmes.'
		},
		longDescription: {
			en: 'A desktop application that plays local MP3 files. The user builds a playlist, controls playback and can trigger rhythm samples in a separate window.',
			fr: "Application de bureau qui lit les fichiers MP3 locaux. L'utilisateur compose sa liste, contrôle la lecture et peut lancer des échantillons rythmiques dans une fenêtre dédiée."
		},
		stack: ['Python', 'Tkinter', 'Pygame'],
		featured: false,
		repo: { url: 'https://github.com/flavien-hugs/mp3music-player', private: false },
		screenshots: [
			{
				name: 'player',
				width: 963,
				height: 607,
				alt: {
					en: 'Main window of the music player',
					fr: 'Fenêtre principale du lecteur de musique'
				}
			}
		],
		features: [
			{
				en: 'Play, pause, stop, previous and next track',
				fr: 'Lecture, pause, arrêt, piste précédente et suivante'
			},
			{
				en: 'Playlist: add or remove one or several files',
				fr: 'Liste de lecture : ajout et retrait de fichiers'
			},
			{
				en: 'Beat maker with twelve samples',
				fr: 'Boîte à rythmes de douze échantillons'
			}
		],
		architecture: [
			{
				en: 'Tkinter interface, audio playback with Pygame',
				fr: 'Interface Tkinter, lecture audio avec Pygame'
			},
			{
				en: 'Track length read from the file with Mutagen',
				fr: 'Durée des morceaux lue dans le fichier avec Mutagen'
			}
		],
		value: {
			en: 'A lightweight player that works offline, and a first experience of desktop applications in Python.',
			fr: 'Un lecteur léger qui fonctionne hors ligne, et une première expérience des applications de bureau en Python.'
		}
	}
];
