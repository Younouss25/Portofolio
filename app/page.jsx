import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Server,
  ShieldCheck,
  Network,
  HardDrive,
  MonitorCog,
  GraduationCap,
  Mail,
  FileText,
  CheckCircle2,
} from "lucide-react";

const skills = [
  "Administration systèmes Windows",
  "Administration Linux",
  "Configuration réseau",
  "Adressage IP et sous-réseaux",
  "Active Directory",
  "Virtualisation",
  "Sauvegarde et restauration",
  "Sécurisation des accès",
  "Supervision de l’infrastructure",
  "Support utilisateurs",
];

const projects = [
  {
    title: "Configuration d’un serveur DHCP sous Linux",
    subtitle: "Administration réseau sous Linux",
    icon: Network,
    context:
      "Mise en place d’un service DHCP sous Linux avec configuration du serveur, paramétrage en adresse fixe et mise en œuvre d’un fonctionnement primaire / secondaire.",
    missions: [
      "Mise à jour de la machine et installation du paquet isc-dhcp-server",
      "Configuration de l’interface réseau avec une adresse IP fixe",
      "Paramétrage du fichier dhcpd.conf",
      "Mise en place d’un failover DHCP entre deux serveurs",
    ],
    tools: ["Linux", "isc-dhcp-server", "DHCP", "IPv4", "Failover"],
    result:
      "Déploiement d’un service DHCP fonctionnel permettant l’attribution dynamique des adresses IP et une meilleure continuité de service.",
  },
  {
    title: "Installation et configuration d’un DNS primaire",
    subtitle: "Administration des services réseau sous Windows Server",
    icon: Server,
    context:
      "Déploiement d’un serveur DNS principal avec création d’une zone de recherche directe et d’une zone de recherche inversée pour assurer la résolution des noms sur le réseau.",
    missions: [
      "Configuration d’une adresse IP statique sur le serveur",
      "Installation du rôle DNS",
      "Création d’une zone directe primaire",
      "Création d’une zone inversée IPv4 et vérification des enregistrements",
    ],
    tools: ["Windows Server", "DNS", "Zone primaire", "Zone inversée"],
    result:
      "Mise en place d’une résolution de noms centralisée et structurée, essentielle au bon fonctionnement des services réseau.",
  },
  {
    title: "Mise en place d’un DNS secondaire",
    subtitle: "Administration des services réseau sous Windows Server",
    icon: ShieldCheck,
    context:
      "Ajout d’un serveur DNS secondaire afin d’assurer la redondance du service et la réplication des zones depuis le serveur maître.",
    missions: [
      "Déploiement du rôle DNS sur le serveur secondaire",
      "Création d’une zone secondaire de recherche directe",
      "Création d’une zone secondaire de recherche inversée",
      "Configuration du transfert de zone depuis le serveur maître",
    ],
    tools: ["Windows Server", "DNS secondaire", "Transfert de zone", "Redondance"],
    result:
      "Renforcement de la disponibilité du service DNS avec une architecture plus fiable et adaptée à un environnement professionnel.",
  },
  {
    title: "Déploiement d’Active Directory avec DNS et DHCP",
    subtitle: "Administration système Microsoft",
    icon: MonitorCog,
    context:
      "Installation d’un contrôleur de domaine avec Active Directory, DNS et DHCP, puis structuration de l’environnement grâce aux unités d’organisation et aux stratégies de groupe.",
    missions: [
      "Promotion du serveur en contrôleur de domaine",
      "Création du domaine et des unités d’organisation",
      "Configuration de plusieurs étendues DHCP selon les VLAN",
      "Mise en place de GPO pour l’administration des postes et utilisateurs",
    ],
    tools: ["Active Directory", "DNS", "DHCP", "GPO", "Windows Server"],
    result:
      "Création d’un environnement d’administration centralisé permettant la gestion des utilisateurs, des postes et des paramètres réseau au sein d’un domaine Windows.",
  },
  {
    title: "Préparation d’un poste avec Sysprep",
    subtitle: "Déploiement système Windows",
    icon: MonitorCog,
    context:
      "Utilisation de l’outil Sysprep pour généraliser une machine Windows avant duplication, afin d’éviter les conflits de SID dans un environnement de domaine.",
    missions: [
      "Accès à l’outil Sysprep depuis Windows",
      "Préparation de la machine avant clonage",
      "Suppression des identifiants spécifiques au poste",
      "Standardisation du poste avant intégration au domaine",
    ],
    tools: ["Windows", "Sysprep", "Déploiement poste", "SID"],
    result:
      "Préparation correcte d’une machine réutilisable dans un environnement professionnel sans conflit d’identifiants système.",
  },
  {
    title: "Déploiement d’OCS Inventory avec serveur LAMP",
    subtitle: "Gestion de parc informatique",
    icon: HardDrive,
    context:
      "Mise en place d’un serveur LAMP puis installation et configuration d’OCS Inventory pour inventorier les machines et centraliser le suivi du parc.",
    missions: [
      "Installation du serveur LAMP et sécurisation de MariaDB",
      "Création de la base de données dbocs et de l’utilisateur associé",
      "Installation d’OCS Inventory et activation des fichiers de configuration",
      "Remontée d’inventaires depuis des postes Linux, Windows et Android",
    ],
    tools: ["Linux", "Apache", "MariaDB", "PHP", "OCS Inventory"],
    result:
      "Mise en service d’une solution d’inventaire de parc permettant de centraliser les informations des équipements et d’améliorer le suivi de l’infrastructure.",
  },
  {
    title: "Installation et sécurisation d’Apache2",
    subtitle: "Administration web sous Linux",
    icon: Server,
    context:
      "Installation d’Apache2, création d’hôtes virtuels, intégration de PHP, gestion des modules MPM et mise en place de mesures de sécurisation du serveur web.",
    missions: [
      "Installation d’Apache2 et compréhension de son arborescence",
      "Création d’hôtes virtuels par nom de domaine et par adresse IP",
      "Implémentation de PHP avec mod_php puis avec PHP-FPM",
      "Sécurisation du serveur par masquage de version, SSL et protection d’accès",
    ],
    tools: ["Apache2", "VirtualHost", "PHP", "PHP-FPM", "SSL", ".htaccess"],
    result:
      "Déploiement d’un serveur web fonctionnel et sécurisé, capable d’héberger des sites avec une configuration professionnelle.",
  },
  {
    title: "Installation et configuration de pfSense",
    subtitle: "Pare-feu et routage réseau",
    icon: ShieldCheck,
    context:
      "Mise en place d’un pare-feu pfSense dans un environnement virtualisé, avec configuration des interfaces réseau, adressage IP, connectivité, accès web et paramétrage initial de l’équipement.",
    missions: [
      "Téléchargement et vérification de l’intégrité de l’image pfSense",
      "Installation du système dans un environnement VMware",
      "Déclaration et configuration des interfaces WAN, LAN et OPT",
      "Réalisation de la configuration de base via le Wizard et tests de connectivité",
    ],
    tools: ["pfSense", "FreeBSD", "VMware", "Routage", "NAT", "Pare-feu"],
    result:
      "Déploiement d’un pare-feu opérationnel permettant de segmenter le réseau, de gérer les interfaces et d’assurer une première couche de sécurisation de l’infrastructure.",
  },
  {
    title: "Déploiement de GLPI sur serveur Linux",
    subtitle: "Gestion de parc et support",
    icon: HardDrive,
    context:
      "Installation d’un serveur LAMP puis déploiement de GLPI afin de gérer un parc informatique, les tickets de support et l’intégration avec l’annuaire Active Directory.",
    missions: [
      "Installation d’Apache, PHP et MariaDB",
      "Création de la base de données et configuration de GLPI",
      "Sécurisation de l’accès par nom de domaine et SSL",
      "Liaison avec Active Directory et mise en place de tickets et notifications",
    ],
    tools: ["Linux", "Apache", "PHP", "MariaDB", "GLPI", "LDAP", "SSL"],
    result:
      "Mise en service d’un outil de gestion de parc et d’assistance, utile pour le suivi des équipements et la gestion des demandes utilisateurs.",
  },
];

const timeline = [
  {
    year: "2026",
    title: "BTS SIO – Option SISR",
    text: "Développement de compétences en administration systèmes et réseaux, déploiement de services d’infrastructure et sécurisation d’environnements techniques.",
  },
  {
    year: "Stage",
    title: "Immersion en environnement télécom chez Africa Mobile Network Services (AMNS)",
    text: "Découverte des enjeux techniques liés aux réseaux, à la disponibilité des services et à l’évolution des infrastructures dans le secteur des télécommunications.",
  },
  {
    year: "Objectif professionnel",
    title: "Évoluer dans l’administration systèmes et réseaux",
    text: "Poursuivre le développement de mes compétences dans l’exploitation, la sécurisation et l’administration d’infrastructures informatiques et réseau.",
  },
];

const btsBlocks = [
  {
    title: "E5 – Support et mise à disposition de services informatiques",
    text: "Épreuve orale et pratique centrée sur les réalisations menées pendant la formation, la démarche professionnelle, la qualité de l’analyse et la capacité à présenter clairement les situations rencontrées.",
  },
  {
    title: "E6 – Administration des systèmes et des réseaux (SISR)",
    text: "Épreuve orale spécifique à l’option SISR, axée sur l’administration des infrastructures, la configuration des services réseau, la cohérence technique des choix réalisés et la maîtrise de l’environnement système et réseau.",
  },
  {
    title: "E7 – Cybersécurité des services informatiques",
    text: "Épreuve écrite de quatre heures spécifique à l’option, portant sur la sécurisation des services informatiques, l’analyse de risques, la protection des infrastructures et la mise en œuvre de réponses adaptées.",
  },
  {
    title: "Objectif du portfolio",
    text: "Présenter de manière claire, structurée et professionnelle mon parcours, mes compétences techniques et mes réalisations afin de valoriser ma préparation aux épreuves du BTS SIO.",
  },
];

const oralTips = [
  "Présenter chaque projet avec une structure simple : contexte, objectif, actions réalisées, résultat.",
  "Employer un vocabulaire technique clair sans réciter les procédures mot à mot.",
  "Montrer ce que j’ai réellement fait, pas seulement ce que le projet permettait de faire.",
  "Conclure chaque présentation par l’intérêt du projet pour une organisation et par les compétences mobilisées.",
];

const watchItems = [
  "Fiabilité et disponibilité des réseaux télécom",
  "Supervision des équipements et des infrastructures",
  "Sécurité réseau et protection des services",
  "Évolution des besoins en connectivité et en performance",
];

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-slate-500">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">{description}</p>
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold">Younouss Fadel DIAW</p>
            <p className="text-sm text-slate-500">BTS SIO • Option SISR</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#profil" className="hover:text-slate-900">Profil</a>
            <a href="#competences" className="hover:text-slate-900">Compétences</a>
            <a href="#projets" className="hover:text-slate-900">Projets</a>
            <a href="#veille" className="hover:text-slate-900">Veille</a>
            <a href="#bts" className="hover:text-slate-900">Épreuves BTS</a>
            <a href="#contact" className="hover:text-slate-900">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="rounded-full bg-slate-900 px-4 py-1 text-sm text-white hover:bg-slate-900">
              Younouss Fadel DIAW • BTS SIO SISR • 2026
            </Badge>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              Portfolio professionnel orienté <span className="text-slate-500">systèmes, réseaux et sécurité</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Je suis Younouss Fadel DIAW, élève en BTS SIO option SISR. Ce portfolio présente mon parcours,
              mes compétences et mes réalisations techniques dans le domaine de l’administration des systèmes,
              de l’infrastructure réseau et de la sécurisation des environnements informatiques.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild className="rounded-2xl px-6 py-6 text-base">
                <a href="#projets">Voir les projets</a>
              </Button>
              <Button asChild variant="outline" className="rounded-2xl px-6 py-6 text-base">
                <a href="#contact">Me contacter</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4"
          >
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-slate-100 p-3">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">Positionnement</p>
                    <p className="mt-2 leading-relaxed text-slate-600">
                      Un profil orienté infrastructure, administration système, support technique et continuité de service.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <GraduationCap className="mb-4 h-6 w-6" />
                  <p className="font-semibold">Formation</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    BTS Services Informatiques aux Organisations, option Solutions d’Infrastructure, Systèmes et Réseaux.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <CheckCircle2 className="mb-4 h-6 w-6" />
                  <p className="font-semibold">Objectif</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Présenter un portfolio clair, sérieux et crédible pour les épreuves du BTS SIO.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </section>

        <section id="profil" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Profil"
            title="À propos"
            description="Ce portfolio présente mon parcours en BTS SIO option SISR, mon intérêt pour l’administration des systèmes et réseaux, ainsi que ma capacité à intervenir sur des environnements techniques nécessitant rigueur, méthode et sens de l’organisation."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Card className="rounded-3xl border-slate-200 shadow-sm lg:col-span-2">
              <CardContent className="p-8">
                <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                  Le BTS SIO option SISR me permet de développer une vision globale du fonctionnement d’un système d’information :
                  installation, configuration, maintenance, sécurisation, assistance et documentation. À travers cette formation,
                  je construis un profil polyvalent capable d’accompagner les besoins techniques d’une organisation et de contribuer
                  au bon fonctionnement de son infrastructure.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <p className="mb-4 font-semibold">Axes de progression</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="rounded-full">Rigueur technique</Badge>
                  <Badge variant="secondary" className="rounded-full">Diagnostic</Badge>
                  <Badge variant="secondary" className="rounded-full">Sécurité</Badge>
                  <Badge variant="secondary" className="rounded-full">Documentation</Badge>
                  <Badge variant="secondary" className="rounded-full">Organisation</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="competences" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Compétences"
            title="Compétences techniques mobilisées"
            description="Les domaines ci-dessous correspondent aux compétences clés développées au cours de ma formation en SISR."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <Card className="h-full rounded-3xl border-slate-200 shadow-sm">
                  <CardContent className="p-6">
                    <p className="text-sm leading-relaxed text-slate-700">{skill}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projets" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Projets"
            title="Réalisations techniques"
            description="Cette section présente plusieurs réalisations menées dans le cadre de ma formation en BTS SIO option SISR."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <Card className="h-full rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-slate-100 p-3">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
                          <p className="mt-2 text-sm text-slate-500">{project.subtitle}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-4">
                      <div>
                        <p className="mb-2 font-medium">Contexte</p>
                        <p className="leading-relaxed text-slate-600">{project.context}</p>
                      </div>
                      <div>
                        <p className="mb-2 font-medium">Missions réalisées</p>
                        <ul className="space-y-2 text-slate-600">
                          {project.missions.map((mission) => (
                            <li key={mission} className="flex gap-2">
                              <span className="mt-1">•</span>
                              <span>{mission}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2 font-medium">Outils / technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {project.tools.map((tool) => (
                            <Badge key={tool} variant="secondary" className="rounded-full">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 font-medium">Résultat</p>
                        <p className="leading-relaxed text-slate-600">{project.result}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Parcours"
            title="Construction du projet professionnel"
            description="Cette partie permet de montrer la cohérence de mon parcours et la logique de progression vers les métiers de l’infrastructure informatique."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {timeline.map((item) => (
              <Card key={item.title} className="rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-8">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.year}</p>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="veille" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Veille technologique"
            title="Veille réalisée pendant mon stage chez Africa Mobile Network Services (AMNS)"
            description="Dans le cadre de mon stage, j’ai mené une veille technologique sur les évolutions du secteur des télécommunications et sur les enjeux liés à la performance des réseaux."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Card className="rounded-3xl border-slate-200 shadow-sm lg:col-span-2">
              <CardContent className="space-y-6 p-8">
                <div>
                  <p className="text-lg font-semibold">Sujet de veille</p>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    L’évolution des infrastructures télécom et l’amélioration de la qualité de service réseau dans les entreprises du secteur.
                  </p>
                </div>
                <div>
                  <p className="text-lg font-semibold">Objectif</p>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    Comprendre comment les entreprises de télécommunications modernisent leurs infrastructures pour garantir la stabilité des connexions,
                    améliorer la couverture réseau et répondre à des besoins croissants en disponibilité des services.
                  </p>
                </div>
                <div>
                  <p className="text-lg font-semibold">Points observés</p>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    {watchItems.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-lg font-semibold">Apport personnel</p>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    Cette veille m’a permis de relier mes apprentissages en BTS SIO SISR aux réalités du terrain, en comprenant mieux les attentes liées
                    à l’administration réseau, à la disponibilité des services et à la sécurisation des infrastructures dans le domaine des télécommunications.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="space-y-6 p-8">
                <div>
                  <p className="font-semibold">Entreprise</p>
                  <p className="mt-2 leading-relaxed text-slate-600">Africa Mobile Network Services (AMNS)</p>
                </div>
                <div>
                  <p className="font-semibold">Secteur</p>
                  <p className="mt-2 leading-relaxed text-slate-600">Télécommunications</p>
                </div>
                <div>
                  <p className="font-semibold">Axes de veille</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="secondary" className="rounded-full">Réseaux</Badge>
                    <Badge variant="secondary" className="rounded-full">Disponibilité</Badge>
                    <Badge variant="secondary" className="rounded-full">Supervision</Badge>
                    <Badge variant="secondary" className="rounded-full">Sécurité</Badge>
                    <Badge variant="secondary" className="rounded-full">Télécom</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="bts" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Épreuves BTS"
            title="Préparation des épreuves professionnelles du BTS SIO"
            description="Ce portfolio met en avant les éléments utiles pour présenter mon parcours, mes compétences et mes réalisations en lien avec les attendus de l’option SISR."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {btsBlocks.map((block) => (
              <Card key={block.title} className="h-full rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <p className="text-lg font-semibold">{block.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{block.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <SectionTitle
            eyebrow="Oral"
            title="Méthode de présentation pour le jour de l’épreuve"
            description="Cette partie résume la posture attendue à l’oral : être clair, structuré, précis et capable d’expliquer ses choix techniques avec recul."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {oralTips.map((tip) => (
              <Card key={tip} className="h-full rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <p className="text-sm leading-relaxed text-slate-700">{tip}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl border-t border-slate-100 px-6 py-20">
          <Card className="overflow-hidden rounded-[2rem] border-slate-200 shadow-sm">
            <CardContent className="grid items-center gap-10 p-10 md:p-14 lg:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Contact</p>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">Un portfolio professionnel construit autour de mes réalisations en SISR</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                  Ce portfolio présente mes compétences, mes réalisations techniques et ma progression dans le domaine des systèmes,
                  des réseaux et de la sécurisation des infrastructures.
                </p>
              </div>
              <div className="grid gap-4">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5" />
                    <span className="font-medium">diaw.younoussfadel@gmail.com</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5" />
                    <span className="font-medium">Portfolio BTS SIO option SISR</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-900 p-6 text-white">
                  <p className="text-lg font-semibold">Engagement</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Mon objectif est de poursuivre ma progression dans l’administration systèmes et réseaux en développant des compétences solides,
                    utiles et directement mobilisables en environnement professionnel.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
