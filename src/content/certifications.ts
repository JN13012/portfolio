import type { Credential, InProgress } from './types'
import thmJrPentesterImg from '../assets/THM/THM_Jr_Pentester.png'
import thmWebAppPentestingImg from '../assets/THM/THM_Web_App_Pentesting.webp'
import thmSecurityEngineerImg from '../assets/THM/THM_Security_Engineer.webp'
import thmSocLevel1Img from '../assets/THM/THM_SOC_Level_1.webp'
import thmAiSecurityImg from '../assets/THM/THM_AI_Security.webp'
import thmDevSecOpsImg from '../assets/THM/THM_DevSecOps.webp'
import thmSuperchargingAIImg from '../assets/THM/THM_Supercharging_AI.webp'
import thmSEC1Img from '../assets/THM/THM - SEC1.png'
import resultSEC1Img from '../assets/THM/Result - SEC1.webp'
import thmSEC0Img from '../assets/THM/THM - SEC0.png'
import resultSEC0Img from '../assets/THM/Result - SEC0.webp'
import thmPreSecurity1Img from '../assets/THM/THM_PreSecurity1.webp'
import cybersecurity101Img from '../assets/THM/Cybersecurity_101.webp'
import ibmAiDeveloperImg from '../assets/Coursera/IBM_AI_Developer.webp'
import generativeAIElevateCareerImg from '../assets/Coursera/Generative_AI_Elevate_Career.webp'
import buildingGenerativeAIPoweredApplicationsWithPythonImg from '../assets/Coursera/Building_Generative_AI_Powered_Applications_with_Python.webp'
import developingAIApplicationsWithPythonAndFlaskImg from '../assets/Coursera/Developing_AI_Applications_with_Python_and_Flask.webp'
import pythonForDataScienceAIDevelopmentImg from '../assets/Coursera/Python_for_Data_Science_AI_Development.webp'
import introductionToHTMLCSSJavaScriptImg from '../assets/Coursera/Introduction_to_HTML_CSS_JavaScript.webp'
import introductionToSoftwareEngineeringImg from '../assets/Coursera/Introduction_to_Software_Engineering.webp'
import generativeAIPromptEngineeringBasicsImg from '../assets/Coursera/Generative_AI_Prompt_Engineering_Basics.webp'
import generativeAIIntroductionAndApplicationsImg from '../assets/Coursera/Generative_AI_Introduction_and_Applications.webp'
import introductionToArtificialIntelligenceImg from '../assets/Coursera/Introduction_to_Artificial_Intelligence.webp'

// Source: certificate files in C:\Users\Cyber\Documents\Certifications (read 2026-10-17, THM again 2026-10-25).
// Hours are the course durations printed on the certificates, rounded up to the hour; Coursera
// certificates print none, so their hours are the sums of the module estimates on coursera.org. TryHackMe verification links follow
// tryhackme.com/certificate/<ID>; THM blocks automated checks (HTTP 429), so open them once in a browser.
// Levels follow the grid in types.ts (CredentialLevel).

export const credentials: Credential[] = [
  {
    id: 'thm-jr-penetration-tester',
    title: 'Jr Penetration Tester',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2026-10-07',
    level: 4,
    credentialId: 'THM-VKWDW1TVUB',
    verifyUrl: 'https://tryhackme.com/certificate/THM-VKWDW1TVUB',
    hours: 96, // 95 h 25 on the certificate
    // Content of the path as rebuilt in May 2026 (TryHackMe blog + Jérémie's own run of it).
    note: {
      fr: 'Le parcours pentest le plus complet de TryHackMe, dans sa version refaite en 2026 (89 salles, 17 modules). Il prépare à la certification PT1.',
      en: 'TryHackMe’s most complete pentest path, in its 2026 rebuild (89 rooms, 17 modules). It is the study path for the PT1 certification.',
    },
    points: [
      { label: { fr: 'Reconnaissance', en: 'Reconnaissance' }, text: { fr: 'passive et active, scan avec Nmap', en: 'passive and active, scanning with Nmap' } },
      { label: { fr: 'Web', en: 'Web' }, text: { fr: 'Burp Suite et OWASP Top 10 2025 : SQLi, XSS, CSRF, SSRF, IDOR, inclusion de fichiers, injection de commandes, API', en: 'Burp Suite and the OWASP Top 10 2025: SQLi, XSS, CSRF, SSRF, IDOR, file inclusion, command injection, APIs' } },
      { label: { fr: 'Exploitation', en: 'Exploitation' }, text: { fr: 'recherche de CVE, Metasploit et shells, attaques de mots de passe', en: 'finding CVEs, Metasploit and shells, password attacks' } },
      { label: { fr: 'Élévation de privilèges', en: 'Privilege escalation' }, text: { fr: 'Linux et Windows', en: 'Linux and Windows' } },
      { label: { fr: 'Active Directory', en: 'Active Directory' }, text: { fr: 'énumération, collecte d’identifiants, mouvement latéral, pivot', en: 'enumeration, credential harvesting, lateral movement, pivoting' } },
      { label: { fr: 'IA', en: 'AI' }, text: { fr: 'pentest de modèles de langage (LLM)', en: 'pentesting language models (LLMs)' } },
      { label: { fr: 'Méthode', en: 'Method' }, text: { fr: 'scripts Python, rédaction de rapport, challenges complets de la reconnaissance à la compromission', en: 'Python scripting, report writing, full challenges from reconnaissance to compromise' } },
    ],
    images: [thmJrPentesterImg],
    thumbPosition: 'center 43%',
    stack: ['Nmap', 'Burp Suite', 'Metasploit', 'Hydra', 'Python', 'Linux', 'OWASP Top 10', 'Active Directory', 'Privilege Escalation', 'LLM Pentesting'],
  },
  {
    id: 'thm-security-engineer',
    title: 'Security Engineer',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2026-10-18',
    level: 2,
    credentialId: 'THM-T6G0XWRUKF',
    verifyUrl: 'https://tryhackme.com/certificate/THM-T6G0XWRUKF',
    hours: 65,
    note: {
      fr: 'Parcours d’ingénierie sécurité, côté défense : concevoir, durcir et surveiller des systèmes.',
      en: 'Security engineering path, on the defensive side: designing, hardening and monitoring systems.',
    },
    points: [
      { label: { fr: 'Réseaux et systèmes', en: 'Networks and systems' }, text: { fr: 'sécurité des réseaux, durcissement des systèmes', en: 'network security, system hardening' } },
      { label: { fr: 'Développement sécurisé', en: 'Secure development' }, text: { fr: 'SSDLC, tests SAST et DAST, sécurité des API', en: 'SSDLC, SAST and DAST testing, API security' } },
      { label: { fr: 'Menaces', en: 'Threats' }, text: { fr: 'modélisation des menaces', en: 'threat modelling' } },
      { label: { fr: 'Risques', en: 'Risk' }, text: { fr: 'gestion des vulnérabilités et des risques', en: 'vulnerability and risk management' } },
      { label: { fr: 'Incidents', en: 'Incidents' }, text: { fr: 'réponse à incident', en: 'incident response' } },
    ],
    images: [thmSecurityEngineerImg],
    thumbPosition: 'center 18%',
    stack: ['Threat Modelling', 'SSDLC', 'SAST / DAST', 'Hardening', 'Network Security', 'Risk Management', 'Incident Response'],
  },
  {
    id: 'thm-soc-level-1',
    title: 'SOC Level 1',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2026-11-16',
    level: 2,
    // The certificate prints no ID: the profile link is the proof.
    verifyUrl: 'https://tryhackme.com/p/JN13',
    hours: 66, // 65 h 29 on the certificate
    note: {
      fr: 'Parcours d’analyste SOC de niveau 1 : surveiller, trier et traiter les alertes.',
      en: 'Level 1 SOC analyst path: monitoring, triaging and handling alerts.',
    },
    points: [
      { label: { fr: 'Alertes', en: 'Alerts' }, text: { fr: 'tri et qualification', en: 'triage and qualification' } },
      { label: { fr: 'Phishing', en: 'Phishing' }, text: { fr: 'analyse d’e-mails suspects', en: 'analysing suspicious emails' } },
      { label: { fr: 'Réseau', en: 'Network' }, text: { fr: 'analyse du trafic', en: 'traffic analysis' } },
      { label: { fr: 'Postes', en: 'Endpoints' }, text: { fr: 'surveillance Windows et Linux', en: 'Windows and Linux monitoring' } },
      { label: { fr: 'SIEM', en: 'SIEM' }, text: { fr: 'investigation dans Splunk', en: 'investigating in Splunk' } },
      { label: { fr: 'Incidents', en: 'Incidents' }, text: { fr: 'réponse à incident', en: 'incident response' } },
    ],
    images: [thmSocLevel1Img],
    stack: ['SIEM', 'Splunk', 'Wireshark', 'EDR', 'Phishing Analysis', 'Incident Response'],
  },
  {
    id: 'thm-devsecops',
    title: 'DevSecOps',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2026-10-26',
    level: 3,
    credentialId: 'THM-LWKWJ8UPAP',
    verifyUrl: 'https://tryhackme.com/certificate/THM-LWKWJ8UPAP',
    hours: 27, // 26 h 45
    note: {
      fr: 'Intégrer la sécurité à chaque étape de la chaîne de livraison logicielle : 5 modules, 18 labs pratiques.',
      en: 'Building security into every step of the software delivery chain: 5 modules, 18 hands-on labs.',
    },
    points: [
      { label: { fr: 'Développement sécurisé', en: 'Secure development' }, text: { fr: 'cycle de développement sécurisé, culture DevSecOps', en: 'secure development lifecycle, DevSecOps culture' } },
      { label: { fr: 'Sécurité du pipeline', en: 'Pipeline security' }, text: { fr: 'outils et configurations de la chaîne CI/CD', en: 'CI/CD tools and configurations' } },
      { label: { fr: 'Tests dans le pipeline', en: 'Testing in the pipeline' }, text: { fr: 'gestion des dépendances, tests SAST et DAST', en: 'dependency management, SAST and DAST testing' } },
      { label: { fr: 'Conteneurs', en: 'Containers' }, text: { fr: 'fonctionnement, failles et durcissement', en: 'how they work, flaws and hardening' } },
      { label: { fr: 'Infrastructure as Code', en: 'Infrastructure as Code' }, text: { fr: 'sur site et dans le cloud', en: 'on premises and in the cloud' } },
    ],
    images: [thmDevSecOpsImg],
    thumbPosition: 'center 21%',
    stack: ['CI/CD Security', 'SAST / DAST', 'Dependency Management', 'Container Security', 'Infrastructure as Code'],
  },
  {
    // Enrolled on 2026-10-26, completed on 2026-11-26. Outline from TryHackMe's launch post (25 rooms, 5 modules) and AI security blog
    // posts (THM pages block automated reads); certificate in C:\Users\Cyber\Documents\Certifications\THM.
    id: 'thm-ai-security',
    title: 'AI Security',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber', 'ia'],
    date: '2026-11-26',
    level: 3,
    // The certificate prints no ID: the profile link is the proof.
    verifyUrl: 'https://tryhackme.com/p/JN13',
    hours: 20, // 19 h 15 on the certificate
    note: {
      fr: 'Parcours de sécurité de l’IA (25 salles, 5 modules), côté attaque et défense. Il prépare à la certification AI1.',
      en: 'AI security path (25 rooms, 5 modules), on both the attack and defence sides. It prepares for the AI1 certification.',
    },
    points: [
      { label: { fr: 'Fondamentaux', en: 'Foundations' }, text: { fr: 'modèles, données et ingénierie de prompts', en: 'models, data and prompt engineering' } },
      { label: { fr: 'Attaque', en: 'Attack' }, text: { fr: 'injection de prompt et failles des LLM, selon l’OWASP LLM Top 10', en: 'prompt injection and LLM flaws, following the OWASP LLM Top 10' } },
      { label: { fr: 'Défense', en: 'Defence' }, text: { fr: 'modélisation des menaces, empoisonnement des données, chaîne d’approvisionnement des modèles', en: 'threat modelling, data poisoning, model supply chain' } },
      { label: { fr: 'RAG', en: 'RAG' }, text: { fr: 'sécurité des systèmes de génération augmentée', en: 'securing retrieval-augmented systems' } },
      { label: { fr: 'Investigation', en: 'Investigation' }, text: { fr: 'reconnaissance de systèmes d’IA, forensique', en: 'AI system reconnaissance, forensics' } },
    ],
    images: [thmAiSecurityImg],
    stack: ['LLM Pentesting', 'Prompt Injection', 'OWASP LLM Top 10', 'MITRE ATLAS', 'RAG', 'AI Threat Modelling', 'AI Forensics'],
  },
  {
    id: 'thm-supercharging-pentesting-ai',
    title: 'Supercharging Your Pentesting With AI',
    issuer: 'TryHackMe',
    kind: 'workshop',
    tracks: ['cyber', 'ia'],
    // Live workshop on 2026-09-30 (5 h, 5 CPE credits), the date shown (Jérémie, 2026-10-26); certificate issued on 2026-10-05.
    // Instructor and agenda: TryHackMe's Luma event page; content: Jérémie's notes from the session.
    date: '2026-09-30',
    level: 3,
    hours: 5,
    note: {
      fr: 'Atelier animé par Lucas Romano : responsable SOC chez Cequence, chercheur de la Synack Red Team, ancien analyste à la NSA.',
      en: 'Workshop led by Lucas Romano: SOC manager at Cequence, Synack Red Team researcher, former NSA analyst.',
    },
    goal: {
      fr: 'construire un agent IA capable de mener un test d’intrusion, de la reconnaissance à l’exploitation.',
      en: 'build an AI agent able to run a penetration test, from reconnaissance to exploitation.',
    },
    points: [
      { text: { fr: 'Donner à l’agent des outils de pentest : sqlmap, serveur MCP de Kali…', en: 'Give the agent pentest tools: sqlmap, Kali’s MCP server…' } },
      { text: { fr: 'Répartir le travail entre sous-agents pour préserver le contexte', en: 'Split the work between sub-agents to preserve context' } },
      { text: { fr: 'Choisir le modèle selon la tâche et son coût', en: 'Pick the model by task and cost' } },
      // Model given by Jérémie (2026-10-31): huggingface.co/HauhauCS/Qwen3.8-27B-Uncensored-HauhauCS-Aggressive-MTP-GGUF
      { text: { fr: 'Utiliser en local, avec Ollama, un modèle non censuré pour le pentest : Qwen 3.8 27B' } },
      { text: { fr: 'Enchaîner reconnaissance, exploitation, chaînage des failles et revue', en: 'Chain reconnaissance, exploitation, vulnerability chaining and review' } },
      { text: { fr: 'Vérifier l’efficacité des prompts, contourner des garde-fous et durcir les siens', en: 'Check how well prompts work, bypass guardrails and harden your own' } },
      { text: { fr: 'Mettre en pratique dans des labs, puis un CTF', en: 'Practise in labs, then a CTF' } },
    ],
    images: [thmSuperchargingAIImg],
    thumbPosition: 'center 57%',
    stack: ['AI Pentesting', 'Claude', 'Ollama', 'Qwen 3.8 27B', 'Agents & sub-agents', 'Harness', 'MCP', 'Kali Linux', 'SQLMap', 'Prompt hardening', 'CTF'],
  },
  {
    id: 'thm-sec1',
    title: 'Cyber Security 101 (SEC1)',
    issuer: 'TryHackMe',
    kind: 'certification',
    tracks: ['cyber'],
    date: '2026-05-24',
    level: 3,
    credentialId: 'THM-6a11ccd3e4df8e0742e97cf5',
    verifyUrl: 'https://tryhackme.com/certification/certificate/0f40a287-3dd5-4732-8880-67a5875a4bb0',
    pro: true,
    examHours: 10,
    // Result page (Result - SEC1.png): 630 / 700 (7 domains × 100), pass mark 455 = 65 %, first attempt, 9 h 54 within a 24-hour window.
    // Tasks: Jérémie's notes « SEC1 Competences » (Obsidian), kept generic (no scenario names).
    note: {
      fr: 'Examen pratique en scénarios sur 7 domaines, à mener sur une fenêtre de 24 h.',
      en: 'Scenario-based practical exam across 7 domains, within a 24-hour window.',
    },
    result: { fr: '630\u00a0/\u00a0700 (90\u00a0%) · terminé en 9\u00a0h\u00a055', en: '630\u00a0/\u00a0700 (90%) · completed in 9\u00a0h\u00a055' },
    points: [
      { label: { fr: 'Réseau', en: 'Network' }, text: { fr: 'analyse de captures (DNS, FTP, IMAP, TCP), identifiants en clair', en: 'capture analysis (DNS, FTP, IMAP, TCP), cleartext credentials' } },
      { label: { fr: 'Systèmes', en: 'Systems' }, text: { fr: 'audit de configuration Linux et Windows (droits, services, tâches planifiées, journaux)', en: 'Linux and Windows configuration audit (permissions, services, scheduled tasks, logs)' } },
      { label: { fr: 'Pentest web', en: 'Web pentesting' }, text: { fr: 'énumération, injection SQL, API exposées, upload de fichiers', en: 'enumeration, SQL injection, exposed APIs, file upload' } },
      { label: { fr: 'Mots de passe', en: 'Passwords' }, text: { fr: 'brute force et cassage (Hydra, John the Ripper, Hashcat)', en: 'brute force and cracking (Hydra, John the Ripper, Hashcat)' } },
      { label: { fr: 'SOC', en: 'SOC' }, text: { fr: 'journaux de pare-feu, alertes et règle Snort, réponse à incident', en: 'firewall logs, Snort alerts and rule, incident response' } },
      { label: { fr: 'Malware', en: 'Malware' }, text: { fr: 'analyse statique et extraction d’IOC (CAPA, FLOSS)', en: 'static analysis and IOC extraction (CAPA, FLOSS)' } },
    ],
    images: [thmSEC1Img, resultSEC1Img],
    stack: ['Wireshark', 'Nmap', 'Burp Suite', 'SQLMap', 'Gobuster', 'Hydra', 'John the Ripper', 'Hashcat', 'Snort', 'PowerShell', 'Linux', 'CAPA / FLOSS', 'MITRE ATT&CK'],
  },
  {
    id: 'thm-sec0',
    title: 'Pre Security (SEC0)',
    issuer: 'TryHackMe',
    kind: 'certification',
    tracks: ['cyber'],
    date: '2026-05-19',
    level: 1,
    credentialId: 'THM-6a0cbce9a1880079284577a7',
    verifyUrl: 'https://tryhackme.com/certification/certificate/d1e4649c-906f-4902-9a56-08fff977dfa3',
    pro: true,
    examHours: 2,
    // Result page (Result - SEC0.png): 540 / 600 (6 domains × 100), pass mark 390 = 65 %, first attempt, 1 h 58.
    note: {
      fr: 'Examen d’entrée en cybersécurité sur six domaines : fonctionnement d’un ordinateur, systèmes d’exploitation, bases du logiciel, réseaux, web, attaques et défenses.',
      en: 'Entry exam in cybersecurity across six domains: how computers work, operating systems, software basics, networking, the web, attacks and defences.',
    },
    result: { fr: '540\u00a0/\u00a0600 (90\u00a0%) · terminé en 1\u00a0h\u00a058', en: '540\u00a0/\u00a0600 (90%) · completed in 1\u00a0h\u00a058' },
    images: [thmSEC0Img, resultSEC0Img],
    stack: ['Networking', 'Linux', 'Windows', 'Web', 'Security Concepts'],
  },
  {
    id: 'thm-pre-security',
    title: 'Pre Security',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2026-04-14',
    level: 1,
    credentialId: 'THM-RHPS6ZUQ2H',
    verifyUrl: 'https://tryhackme.com/certificate/THM-RHPS6ZUQ2H',
    hours: 20, // 19 h 10
    note: {
      fr: 'Les fondamentaux avant la sécurité, pour comprendre ce qu’on protège.',
      en: 'The basics before security, to understand what is being protected.',
    },
    points: [
      { label: { fr: 'Réseaux', en: 'Networking' }, text: { fr: 'fonctionnement des réseaux et d’Internet', en: 'how networks and the Internet work' } },
      { label: { fr: 'Web', en: 'Web' }, text: { fr: 'fonctionnement du web', en: 'how the web works' } },
      { label: { fr: 'Systèmes', en: 'Systems' }, text: { fr: 'Linux et Windows', en: 'Linux and Windows' } },
      { label: { fr: 'Sécurité', en: 'Security' }, text: { fr: 'principes de l’attaque et de la défense', en: 'offensive and defensive principles' } },
    ],
    images: [thmPreSecurity1Img],
    thumbPosition: 'center 43%',
    stack: ['Networking', 'Linux', 'Windows', 'Web', 'Offensive Security', 'Defensive Security'],
    // THM-ZCUCFFIQO5, 2025-09-04, 7 h 38: the version before TryHackMe rebuilt the path.
    previous: {
      fr: 'Première version du parcours terminée en 09/2025 (8 h). Refait en entier après sa refonte par TryHackMe : nouvelle version terminée le 14/04/2026.',
      en: 'First version of the path completed in 09/2025 (8 h). Done again in full after TryHackMe rebuilt it: new version completed on 14/04/2026.',
    },
  },
  {
    id: 'thm-cyber-security-101',
    title: 'Cyber Security 101',
    issuer: 'TryHackMe',
    kind: 'learning-path',
    tracks: ['cyber'],
    date: '2025-10-14',
    level: 2,
    credentialId: 'THM-VEMPGXQSXD',
    verifyUrl: 'https://tryhackme.com/certificate/THM-VEMPGXQSXD',
    hours: 46, // 45 h 53
    note: {
      fr: 'Le tronc commun de TryHackMe : les bases de l’attaque comme de la défense.',
      en: 'TryHackMe’s core path: the basics of both attack and defence.',
    },
    points: [
      { label: { fr: 'Systèmes', en: 'Systems' }, text: { fr: 'administration Linux et Windows, Active Directory', en: 'Linux and Windows administration, Active Directory' } },
      { label: { fr: 'Réseau', en: 'Network' }, text: { fr: 'analyse réseau, pare-feu et IDS/IPS', en: 'network analysis, firewalls and IDS/IPS' } },
      { label: { fr: 'Cryptographie', en: 'Cryptography' }, text: { fr: 'chiffrement et attaques de mots de passe', en: 'encryption and password attacks' } },
      { label: { fr: 'Attaque', en: 'Offence' }, text: { fr: 'exploitation de vulnérabilités web et système', en: 'web and system exploitation' } },
      { label: { fr: 'Défense', en: 'Defence' }, text: { fr: 'réponse à incident et analyse forensique', en: 'incident response and forensics' } },
    ],
    images: [cybersecurity101Img],
    thumbPosition: 'center 43%',
    stack: ['Nmap', 'Wireshark', 'Burp Suite', 'Metasploit', 'John the Ripper', 'Hashcat', 'Hydra', 'Linux', 'Active Directory', 'IDS/IPS', 'Forensics'],
  },
  {
    // Hours: sum of the 10 courses' module estimates on coursera.org (2026-10-26).
    id: 'ibm-ai-developer',
    title: 'IBM AI Developer',
    issuer: 'IBM · Coursera',
    kind: 'professional-certificate',
    tracks: ['ia', 'dev'],
    date: '2026-04-08',
    level: 3,
    credentialId: 'NLPNAKCP7EFK',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/NLPNAKCP7EFK',
    hours: 149,
    pro: true,
    note: {
      fr: 'Certificat professionnel IBM de 10 cours : créer des applications web et des solutions d’IA générative avec Python.',
      en: 'Ten-course IBM professional certificate: building web applications and generative AI solutions with Python.',
    },
    points: [
      { label: { fr: 'Développement', en: 'Development' }, text: { fr: 'HTML, CSS, JavaScript, Python et Flask, cycle de vie du logiciel', en: 'HTML, CSS, JavaScript, Python and Flask, the software development lifecycle' } },
      { label: { fr: 'Data', en: 'Data' }, text: { fr: 'Python pour la data science : Pandas, NumPy, API, web scraping', en: 'Python for data science: Pandas, NumPy, APIs, web scraping' } },
      { label: { fr: 'IA générative', en: 'Generative AI' }, text: { fr: 'concepts, prompt engineering, LLM, RAG avec LangChain', en: 'concepts, prompt engineering, LLMs, RAG with LangChain' } },
      { label: { fr: 'Projets', en: 'Projects' }, text: { fr: 'analyse de sentiments, légendes d’images, chatbot, assistant vocal, compte rendu de réunion, traducteur vocal', en: 'sentiment analysis, image captioning, chatbot, voice assistant, meeting companion, voice translator' } },
    ],
    images: [ibmAiDeveloperImg],
    thumbPosition: 'center 0%',
    stack: ['Python', 'Flask', 'JavaScript', 'Pandas', 'NumPy', 'LangChain', 'Hugging Face', 'LLM', 'RAG', 'Prompt Engineering', 'SDLC', 'Unit Testing'],
    includes: [
      { title: 'Introduction to Software Engineering' },
      { title: 'Introduction to Artificial Intelligence (AI)' },
      { title: 'Generative AI: Introduction and Applications' },
      { title: 'Generative AI: Prompt Engineering Basics' },
      { title: 'Introduction to HTML, CSS, & JavaScript' },
      { title: 'Python for Data Science, AI & Development' },
      { title: 'Developing AI Applications with Python and Flask' },
      { title: 'Building Generative AI-Powered Applications with Python' },
      { title: 'Generative AI: Elevate your Software Development Career' },
      { title: 'Software Developer Career Guide and Interview Preparation', grade: 89.9 },
    ],
  },
  {
    id: 'coursera-ai-for-developers',
    title: 'Generative AI: Elevate your Software Development Career',
    cardTitle: 'GenAI for Software Development',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia', 'dev'],
    date: '2026-04-08',
    level: 3,
    credentialId: 'KGTVEZVG1XYB',
    verifyUrl: 'https://coursera.org/verify/KGTVEZVG1XYB',
    hours: 24,
    grade: 96.33,
    note: {
      fr: 'L’IA générative appliquée à tout le travail du développeur, de la conception à la mise en production.',
      en: 'Generative AI applied to all of a developer’s work, from design to production.',
    },
    points: [
      { label: { fr: 'Bases', en: 'Basics' }, text: { fr: 'environnement de développement avec l’IA, prompts, chatbot avec l’API OpenAI', en: 'an AI development environment, prompts, a chatbot with the OpenAI API' } },
      { label: { fr: 'Conception', en: 'Design' }, text: { fr: 'diagrammes d’architecture, schéma de base de données, prototypes web', en: 'architecture diagrams, database schema, web prototypes' } },
      { label: { fr: 'Workflows', en: 'Workflows' }, text: { fr: 'revue de code, génération de tests, documentation, Dockerfiles, CI/CD et sécurité', en: 'code review, test generation, documentation, Dockerfiles, CI/CD and security' } },
      { label: { fr: 'Agents', en: 'Agents' }, text: { fr: 'agents IA, RAG avec LangChain, vibe coding', en: 'AI agents, RAG with LangChain, vibe coding' } },
      { label: { fr: 'Projet final', en: 'Final project' }, text: { fr: 'CodeCraftHub, une plateforme d’apprentissage pour développeurs', en: 'CodeCraftHub, a learning platform for developers' } },
    ],
    images: [generativeAIElevateCareerImg],
    stack: ['Generative AI', 'OpenAI', 'LangChain', 'AI Agents', 'RAG', 'Code Review', 'Unit Testing', 'Docker', 'CI/CD'],
  },
  {
    id: 'coursera-ai-powered-apps',
    title: 'Building Generative AI-Powered Applications with Python',
    cardTitle: 'GenAI Apps with Python',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia'],
    date: '2026-03-29',
    level: 3,
    credentialId: 'OM4ZXGM73HG4',
    verifyUrl: 'https://coursera.org/verify/OM4ZXGM73HG4',
    hours: 14,
    grade: 98.33,
    // Points: what Jérémie built in each module, from his six public repos (Coursera-Lab, checked 2026-10-26).
    note: {
      fr: 'Une application d’IA générative par module, en Python. Six sont publiées sur GitHub et présentées dans les projets.',
      en: 'One generative AI application per module, in Python. Six are published on GitHub and shown in the projects.',
    },
    points: [
      { label: { fr: 'Chatbot', en: 'Chatbot' }, text: { fr: 'conversation avec mémoire sur un LLM open source (Blenderbot, Hugging Face)', en: 'a conversation with memory on an open-source LLM (Blenderbot, Hugging Face)' } },
      { label: { fr: 'Voix', en: 'Voice' }, text: { fr: 'un assistant vocal, avec la reconnaissance et la synthèse d’IBM Watson et les réponses de Llama 3 via Groq', en: 'a voice assistant, with IBM Watson speech recognition and synthesis and answers from Llama 3 through Groq' } },
      { label: { fr: 'Réunions', en: 'Meetings' }, text: { fr: 'transcription avec Whisper, résumé et actions par un LLM sur watsonx', en: 'transcription with Whisper, summary and action items from an LLM on watsonx' } },
      { label: { fr: 'Documents', en: 'Documents' }, text: { fr: 'questions sur des CV en PDF avec le RAG (LangChain, FAISS, Llama 3)', en: 'questions on PDF CVs with RAG (LangChain, FAISS, Llama 3)' } },
      { label: { fr: 'Traduction', en: 'Translation' }, text: { fr: 'un traducteur vocal qui écoute, traduit avec un LLM puis lit la traduction', en: 'a voice translator that listens, translates with an LLM, then reads the translation aloud' } },
      { label: { fr: 'Coach', en: 'Coach' }, text: { fr: 'CV adapté, lettre de motivation et conseils (Llama 3.2 sur watsonx, Gradio)', en: 'tailored CV, cover letter and advice (Llama 3.2 on watsonx, Gradio)' } },
      { label: { fr: 'Image', en: 'Image' }, text: { fr: 'légendes de photos générées (BLIP, Gradio)', en: 'generated photo captions (BLIP, Gradio)' } },
    ],
    images: [buildingGenerativeAIPoweredApplicationsWithPythonImg],
    stack: ['Python', 'Flask', 'Gradio', 'Hugging Face', 'LangChain', 'FAISS', 'Llama', 'watsonx', 'IBM Watson', 'Whisper', 'RAG', 'STT / TTS'],
  },
  {
    id: 'coursera-ai-apps-flask',
    title: 'Developing AI Applications with Python and Flask',
    cardTitle: 'AI Apps with Python & Flask',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia', 'dev'],
    date: '2026-01-18',
    level: 3,
    credentialId: 'F6WBNDC4FJY5',
    verifyUrl: 'https://coursera.org/verify/F6WBNDC4FJY5',
    hours: 13,
    grade: 95,
    note: {
      fr: 'Développer, tester et déployer des applications d’IA avec Python et Flask.',
      en: 'Building, testing and deploying AI applications with Python and Flask.',
    },
    points: [
      { label: { fr: 'Code Python', en: 'Python code' }, text: { fr: 'modules et packages, style PEP 8, analyse statique, tests unitaires', en: 'modules and packages, PEP 8 style, static analysis, unit tests' } },
      { label: { fr: 'Web', en: 'Web' }, text: { fr: 'applications Flask et API REST : routes, GET et POST, erreurs, CRUD, déploiement', en: 'Flask apps and REST APIs: routes, GET and POST, errors, CRUD, deployment' } },
      { label: { fr: 'IA', en: 'AI' }, text: { fr: 'analyse de sentiments et détecteur d’émotions avec IBM Watson', en: 'sentiment analysis and an emotion detector with IBM Watson' } },
    ],
    images: [developingAIApplicationsWithPythonAndFlaskImg],
    stack: ['Python', 'Flask', 'REST API', 'IBM Watson', 'NLP', 'Unit Testing'],
  },
  {
    id: 'coursera-python-data-science',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia', 'data'],
    date: '2025-12-28',
    level: 2,
    credentialId: 'H95F0TYUMUAS',
    verifyUrl: 'https://coursera.org/verify/H95F0TYUMUAS',
    hours: 25,
    grade: 95.25,
    note: {
      fr: 'Python, des bases jusqu’à la collecte et l’analyse de données.',
      en: 'Python, from the basics to collecting and analysing data.',
    },
    points: [
      { label: { fr: 'Bases', en: 'Basics' }, text: { fr: 'variables, structures de données, boucles, fonctions, classes', en: 'variables, data structures, loops, functions, classes' } },
      { label: { fr: 'Données', en: 'Data' }, text: { fr: 'fichiers CSV, JSON et texte, analyse avec Pandas et NumPy', en: 'CSV, JSON and text files, analysis with Pandas and NumPy' } },
      { label: { fr: 'Collecte', en: 'Collection' }, text: { fr: 'API REST et web scraping', en: 'REST APIs and web scraping' } },
      { label: { fr: 'Outils', en: 'Tools' }, text: { fr: 'notebooks Jupyter, scripts d’automatisation', en: 'Jupyter notebooks, automation scripts' } },
    ],
    images: [pythonForDataScienceAIDevelopmentImg],
    stack: ['Python', 'Pandas', 'NumPy', 'Jupyter', 'BeautifulSoup', 'Requests'],
  },
  {
    id: 'coursera-frontend-basics',
    title: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['dev'],
    date: '2025-12-15',
    level: 1,
    credentialId: 'A20JJCLT97MT',
    verifyUrl: 'https://coursera.org/verify/A20JJCLT97MT',
    hours: 15,
    grade: 79.5,
    note: {
      fr: 'Les bases du développement web côté navigateur.',
      en: 'The basics of web development in the browser.',
    },
    points: [
      { label: { fr: 'HTML', en: 'HTML' }, text: { fr: 'structure des pages, éléments HTML5', en: 'page structure, HTML5 elements' } },
      { label: { fr: 'CSS', en: 'CSS' }, text: { fr: 'mise en forme et mise en page', en: 'styling and layout' } },
      { label: { fr: 'JavaScript', en: 'JavaScript' }, text: { fr: 'interactivité et manipulation du DOM', en: 'interactivity and DOM manipulation' } },
      { label: { fr: 'Projet final', en: 'Final project' }, text: { fr: 'un site portfolio', en: 'a portfolio website' } },
    ],
    images: [introductionToHTMLCSSJavaScriptImg],
    stack: ['HTML', 'CSS', 'JavaScript', 'DOM', 'Responsive'],
  },
  {
    id: 'coursera-software-engineering',
    title: 'Introduction to Software Engineering',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['dev'],
    date: '2025-12-06',
    level: 1,
    credentialId: 'S75GBCKEF350',
    verifyUrl: 'https://coursera.org/verify/S75GBCKEF350',
    hours: 15,
    grade: 85.7,
    note: {
      fr: 'Les principes de l’ingénierie logicielle, du cycle de vie au code.',
      en: 'Software engineering principles, from the lifecycle to the code.',
    },
    points: [
      { label: { fr: 'Cycle de vie', en: 'Lifecycle' }, text: { fr: 'SDLC et méthodologies de développement', en: 'the SDLC and development methodologies' } },
      { label: { fr: 'Développement', en: 'Development' }, text: { fr: 'front-end, back-end, environnements de développement', en: 'front end, back end, development environments' } },
      { label: { fr: 'Programmation', en: 'Programming' }, text: { fr: 'bases de la programmation', en: 'programming basics' } },
      { label: { fr: 'Architecture', en: 'Architecture' }, text: { fr: 'conception logicielle, design patterns, UML', en: 'software design, design patterns, UML' } },
    ],
    images: [introductionToSoftwareEngineeringImg],
    stack: ['Python', 'SDLC', 'Software Architecture', 'Design Patterns', 'UML', 'Git'],
  },
  {
    id: 'coursera-prompt-engineering',
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia'],
    date: '2025-12-07',
    level: 1,
    credentialId: '3XOZ0WH2CR6Q',
    verifyUrl: 'https://coursera.org/verify/3XOZ0WH2CR6Q',
    hours: 9,
    grade: 95,
    note: {
      fr: 'Écrire des prompts clairs qui donnent des réponses fiables.',
      en: 'Writing clear prompts that give reliable answers.',
    },
    points: [
      { label: { fr: 'Techniques', en: 'Techniques' }, text: { fr: 'zero-shot, few-shot, Chain-of-Thought, Tree-of-Thought', en: 'zero-shot, few-shot, Chain-of-Thought, Tree-of-Thought' } },
      { label: { fr: 'Méthodes', en: 'Methods' }, text: { fr: 'Interview Pattern et Playoff Method pour affiner les réponses', en: 'the Interview Pattern and Playoff Method to refine answers' } },
      { label: { fr: 'Évaluation', en: 'Evaluation' }, text: { fr: 'juger la justesse et l’utilité des réponses', en: 'judging how accurate and useful answers are' } },
      { label: { fr: 'Usages', en: 'Uses' }, text: { fr: 'prompts pour le texte, l’image et le multimodal', en: 'prompts for text, images and multimodal tools' } },
    ],
    images: [generativeAIPromptEngineeringBasicsImg],
    stack: ['Prompt Engineering', 'Chain-of-Thought', 'Few-shot', 'Generative AI'],
  },
  {
    id: 'coursera-genai-introduction',
    title: 'Generative AI: Introduction and Applications',
    cardTitle: 'Generative AI: Introduction',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia'],
    date: '2025-12-06',
    level: 1,
    credentialId: '3927OTCZAQJ5',
    verifyUrl: 'https://coursera.org/verify/3927OTCZAQJ5',
    hours: 8,
    grade: 95,
    note: {
      fr: 'Ce qu’est l’IA générative, ce qu’elle sait faire et avec quels outils.',
      en: 'What generative AI is, what it can do and with which tools.',
    },
    points: [
      { label: { fr: 'Concepts', en: 'Concepts' }, text: { fr: 'fonctionnement et capacités des modèles génératifs', en: 'how generative models work and what they can do' } },
      { label: { fr: 'Usages', en: 'Uses' }, text: { fr: 'texte, code, image, audio et vidéo', en: 'text, code, images, audio and video' } },
      { label: { fr: 'Outils', en: 'Tools' }, text: { fr: 'panorama des outils et cas d’usage par secteur', en: 'an overview of tools and use cases by industry' } },
    ],
    images: [generativeAIIntroductionAndApplicationsImg],
    stack: ['Generative AI', 'LLM', 'Machine Learning'],
  },
  {
    id: 'coursera-introduction-to-ai',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM · Coursera',
    kind: 'course',
    tracks: ['ia'],
    date: '2025-12-03',
    level: 1,
    credentialId: 'P1E4SA74GBKA',
    verifyUrl: 'https://coursera.org/verify/P1E4SA74GBKA',
    hours: 14,
    grade: 94,
    note: {
      fr: 'Les fondamentaux de l’IA et de ses usages.',
      en: 'AI fundamentals and how AI is used.',
    },
    points: [
      { label: { fr: 'Concepts', en: 'Concepts' }, text: { fr: 'machine learning, deep learning, réseaux de neurones, IA générative', en: 'machine learning, deep learning, neural networks, generative AI' } },
      { label: { fr: 'Domaines', en: 'Domains' }, text: { fr: 'applications de l’IA par domaine', en: 'AI applications by domain' } },
      { label: { fr: 'Entreprises', en: 'Business' }, text: { fr: 'transformation des métiers et des carrières', en: 'how jobs and careers change' } },
      { label: { fr: 'Éthique', en: 'Ethics' }, text: { fr: 'enjeux, risques et IA responsable', en: 'issues, risks and responsible AI' } },
    ],
    images: [introductionToArtificialIntelligenceImg],
    stack: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Responsible AI'],
  },
]

export const inProgress: InProgress[] = [
  {
    // Outline read on the path page (6 modules) on 2026-12-10; progress given by Jérémie (the page showed 14 %).
    id: 'thm-web-app-pentesting',
    title: 'Web Application Pentesting',
    issuer: 'TryHackMe',
    tracks: ['cyber'],
    progress: 0.15,
    measuredAt: '2026-12-10',
    verifyUrl: 'https://tryhackme.com/path/outline/webapppentesting',
    note: {
      fr: 'Parcours avancé de pentest d’applications web, en 6 modules : authentification, injections, attaques côté serveur et côté client, HTTP request smuggling et failles des frameworks.',
    },
    points: [
      { label: { fr: 'Authentification' }, text: { fr: 'énumération et force brute, sessions, JWT, OAuth, MFA' } },
      { label: { fr: 'Injections' }, text: { fr: 'SQL avancée, SSTI, XXE, LDAP, NoSQL' } },
      { label: { fr: 'Côté serveur' }, text: { fr: 'SSRF, inclusion de fichiers, désérialisation, race conditions, prototype pollution' } },
      { label: { fr: 'Côté client' }, text: { fr: 'XSS, CSRF, attaques DOM, SOP et CORS' } },
      { label: { fr: 'Protocole et frameworks' }, text: { fr: 'HTTP request smuggling, lecture du code d’un framework pour en exploiter les failles' } },
    ],
    images: [thmWebAppPentestingImg],
    stack: ['Burp Suite', 'SQL Injection', 'XSS', 'SSRF', 'JWT', 'OAuth'],
  },
]

const byTitle = (title: string) => credentials.find(c => c.title === title)

/** Grades of a professional certificate's courses, from their own cards or from its list. */
export const courseGrades = (c: Credential) => (c.includes ?? []).map(course => course.grade ?? byTitle(course.title)?.grade)

/** Plain mean of the course grades, rounded: Coursera gives none for the whole certificate. */
export function averageGrade(c: Credential) {
  const grades = courseGrades(c)
  if (!grades.length || grades.some(grade => grade === undefined)) return undefined
  return Math.round(grades.reduce<number>((sum, grade) => sum + grade!, 0) / grades.length)
}
