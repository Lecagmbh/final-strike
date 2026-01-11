// ============================================
// FINAL STRIKE - TRANSLATIONS
// Default: English | 9 Languages
// DE, EN, FR, ES, RU, ZH, PT, PL, TR
// ============================================

export type Language = 'en' | 'de' | 'fr' | 'es' | 'ru' | 'zh' | 'pt' | 'pl' | 'tr';

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'de', 'fr', 'es', 'ru', 'zh', 'pt', 'pl', 'tr'];

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  ru: 'Русский',
  zh: '中文',
  pt: 'Português',
  pl: 'Polski',
  tr: 'Türkçe',
};

export const LANGUAGE_FLAGS: Record<Language, string> = {
  en: '🇬🇧',
  de: '🇩🇪',
  fr: '🇫🇷',
  es: '🇪🇸',
  ru: '🇷🇺',
  zh: '🇨🇳',
  pt: '🇧🇷',
  pl: '🇵🇱',
  tr: '🇹🇷',
};

// Translation type
type T9 = Record<Language, string>;

// ============================================
// ALL TRANSLATIONS
// ============================================

export const translations = {
  // ==================== INTRO CINEMATIC ====================
  intro: {
    year: { en: '2089', de: '2089', fr: '2089', es: '2089', ru: '2089', zh: '2089', pt: '2089', pl: '2089', tr: '2089' } as T9,
    warningTitle: { 
      en: 'GLOBAL TENSIONS REACH CRITICAL POINT',
      de: 'GLOBALE SPANNUNGEN ERREICHEN KRITISCHEN PUNKT',
      fr: 'LES TENSIONS MONDIALES ATTEIGNENT UN POINT CRITIQUE',
      es: 'LAS TENSIONES GLOBALES ALCANZAN UN PUNTO CRÍTICO',
      ru: 'ГЛОБАЛЬНАЯ НАПРЯЖЁННОСТЬ ДОСТИГЛА КРИТИЧЕСКОЙ ТОЧКИ',
      zh: '全球紧张局势达到临界点',
      pt: 'TENSÕES GLOBAIS ATINGEM PONTO CRÍTICO',
      pl: 'GLOBALNE NAPIĘCIA OSIĄGAJĄ PUNKT KRYTYCZNY',
      tr: 'KÜRESEL GERGİNLİKLER KRİTİK NOKTAYA ULAŞTI'
    } as T9,
    defcon: { en: 'DEFCON 1', de: 'DEFCON 1', fr: 'DEFCON 1', es: 'DEFCON 1', ru: 'DEFCON 1', zh: 'DEFCON 1', pt: 'DEFCON 1', pl: 'DEFCON 1', tr: 'DEFCON 1' } as T9,
    launchTitle: {
      en: 'LAUNCH SEQUENCE INITIATED',
      de: 'STARTSEQUENZ EINGELEITET',
      fr: 'SÉQUENCE DE LANCEMENT INITIÉE',
      es: 'SECUENCIA DE LANZAMIENTO INICIADA',
      ru: 'ЗАПУСК ИНИЦИИРОВАН',
      zh: '发射程序已启动',
      pt: 'SEQUÊNCIA DE LANÇAMENTO INICIADA',
      pl: 'SEKWENCJA STARTOWA ZAINICJOWANA',
      tr: 'FIRLATMA SEKANSINA BAŞLANDI'
    } as T9,
    casualties: {
      en: 'ESTIMATED CASUALTIES',
      de: 'GESCHÄTZTE OPFER',
      fr: 'VICTIMES ESTIMÉES',
      es: 'VÍCTIMAS ESTIMADAS',
      ru: 'ПРЕДПОЛАГАЕМЫЕ ЖЕРТВЫ',
      zh: '预计伤亡人数',
      pt: 'VÍTIMAS ESTIMADAS',
      pl: 'SZACOWANE OFIARY',
      tr: 'TAHMİNİ KAYIPLAR'
    } as T9,
    aftermath1: {
      en: 'CIVILIZATION AS WE KNEW IT...',
      de: 'DIE ZIVILISATION WIE WIR SIE KANNTEN...',
      fr: 'LA CIVILISATION TELLE QUE NOUS LA CONNAISSIONS...',
      es: 'LA CIVILIZACIÓN TAL COMO LA CONOCÍAMOS...',
      ru: 'ЦИВИЛИЗАЦИЯ, КАКОЙ МЫ ЕЁ ЗНАЛИ...',
      zh: '我们所知的文明...',
      pt: 'A CIVILIZAÇÃO COMO CONHECÍAMOS...',
      pl: 'CYWILIZACJA JAKĄ ZNALIŚMY...',
      tr: 'BİLDİĞİMİZ MEDENİYET...'
    } as T9,
    aftermath2: {
      en: '...WAS GONE.',
      de: '...WAR VERSCHWUNDEN.',
      fr: '...AVAIT DISPARU.',
      es: '...HABÍA DESAPARECIDO.',
      ru: '...ИСЧЕЗЛА.',
      zh: '...已经消失。',
      pt: '...HAVIA DESAPARECIDO.',
      pl: '...ZNIKNĘŁA.',
      tr: '...YOK OLMUŞTU.'
    } as T9,
    rise1: {
      en: 'FROM THE ASHES',
      de: 'AUS DER ASCHE',
      fr: 'DES CENDRES',
      es: 'DE LAS CENIZAS',
      ru: 'ИЗ ПЕПЛА',
      zh: '从灰烬中',
      pt: 'DAS CINZAS',
      pl: 'Z POPIOŁÓW',
      tr: 'KÜLLERDEN'
    } as T9,
    rise2: {
      en: 'NEW POWERS RISE',
      de: 'ERHEBEN SICH NEUE MÄCHTE',
      fr: 'DE NOUVELLES PUISSANCES ÉMERGENT',
      es: 'SURGEN NUEVOS PODERES',
      ru: 'ВОССТАЮТ НОВЫЕ СИЛЫ',
      zh: '新势力崛起',
      pt: 'NOVOS PODERES SURGEM',
      pl: 'POWSTAJĄ NOWE POTĘGI',
      tr: 'YENİ GÜÇLER YÜKSELİYOR'
    } as T9,
    tagline: {
      en: 'REBUILD • CONQUER • SURVIVE',
      de: 'AUFBAUEN • EROBERN • ÜBERLEBEN',
      fr: 'RECONSTRUIRE • CONQUÉRIR • SURVIVRE',
      es: 'RECONSTRUIR • CONQUISTAR • SOBREVIVIR',
      ru: 'ВОССТАНОВИТЬ • ЗАВОЕВАТЬ • ВЫЖИТЬ',
      zh: '重建 • 征服 • 生存',
      pt: 'RECONSTRUIR • CONQUISTAR • SOBREVIVER',
      pl: 'ODBUDOWAĆ • PODBIĆ • PRZETRWAĆ',
      tr: 'YENİDEN İNŞA ET • FETHET • HAYATTA KAL'
    } as T9,
    pressEnter: {
      en: 'PRESS TO CONTINUE',
      de: 'DRÜCKEN UM FORTZUFAHREN',
      fr: 'APPUYEZ POUR CONTINUER',
      es: 'PRESIONA PARA CONTINUAR',
      ru: 'НАЖМИТЕ ЧТОБЫ ПРОДОЛЖИТЬ',
      zh: '按任意键继续',
      pt: 'PRESSIONE PARA CONTINUAR',
      pl: 'NACIŚNIJ ABY KONTYNUOWAĆ',
      tr: 'DEVAM ETMEK İÇİN BASIN'
    } as T9,
    skip: {
      en: 'Skip',
      de: 'Überspringen',
      fr: 'Passer',
      es: 'Saltar',
      ru: 'Пропустить',
      zh: '跳过',
      pt: 'Pular',
      pl: 'Pomiń',
      tr: 'Atla'
    } as T9,
  },

  // ==================== ONBOARDING ====================
  onboarding: {
    oldWorldGone: {
      en: 'THE OLD WORLD IS GONE',
      de: 'DIE ALTE WELT IST VERSCHWUNDEN',
      fr: "L'ANCIEN MONDE A DISPARU",
      es: 'EL VIEJO MUNDO HA DESAPARECIDO',
      ru: 'СТАРЫЙ МИР ИСЧЕЗ',
      zh: '旧世界已经消亡',
      pt: 'O VELHO MUNDO ACABOU',
      pl: 'STARY ŚWIAT ZNIKNĄŁ',
      tr: 'ESKİ DÜNYA YOK OLDU'
    } as T9,
    commandersFight: {
      en: '200 COMMANDERS FIGHT FOR SUPREMACY',
      de: '200 KOMMANDANTEN KÄMPFEN UM DIE VORHERRSCHAFT',
      fr: '200 COMMANDANTS SE BATTENT POUR LA SUPRÉMATIE',
      es: '200 COMANDANTES LUCHAN POR LA SUPREMACÍA',
      ru: '200 КОМАНДИРОВ СРАЖАЮТСЯ ЗА ГОСПОДСТВО',
      zh: '200名指挥官争夺霸权',
      pt: '200 COMANDANTES LUTAM PELA SUPREMACIA',
      pl: '200 DOWÓDCÓW WALCZY O DOMINACJĘ',
      tr: '200 KOMUTAN ÜSTÜNLÜK İÇİN SAVAŞIYOR'
    } as T9,
    controlResources: {
      en: 'CONTROL THE RESOURCES',
      de: 'KONTROLLIERE DIE RESSOURCEN',
      fr: 'CONTRÔLEZ LES RESSOURCES',
      es: 'CONTROLA LOS RECURSOS',
      ru: 'КОНТРОЛИРУЙ РЕСУРСЫ',
      zh: '控制资源',
      pt: 'CONTROLE OS RECURSOS',
      pl: 'KONTROLUJ ZASOBY',
      tr: 'KAYNAKLARI KONTROL ET'
    } as T9,
    controlFuture: {
      en: 'CONTROL THE FUTURE',
      de: 'KONTROLLIERE DIE ZUKUNFT',
      fr: "CONTRÔLEZ L'AVENIR",
      es: 'CONTROLA EL FUTURO',
      ru: 'КОНТРОЛИРУЙ БУДУЩЕЕ',
      zh: '掌控未来',
      pt: 'CONTROLE O FUTURO',
      pl: 'KONTROLUJ PRZYSZŁOŚĆ',
      tr: 'GELECEĞİ KONTROL ET'
    } as T9,
    buildArmy: {
      en: 'BUILD YOUR ARMY',
      de: 'BAUE DEINE ARMEE',
      fr: 'CONSTRUISEZ VOTRE ARMÉE',
      es: 'CONSTRUYE TU EJÉRCITO',
      ru: 'СОЗДАЙ СВОЮ АРМИЮ',
      zh: '建立你的军队',
      pt: 'CONSTRUA SEU EXÉRCITO',
      pl: 'ZBUDUJ SWOJĄ ARMIĘ',
      tr: 'ORDUNU KUR'
    } as T9,
    writeLegacy: {
      en: 'WRITE YOUR LEGACY',
      de: 'SCHREIBE DEIN VERMÄCHTNIS',
      fr: 'ÉCRIVEZ VOTRE HÉRITAGE',
      es: 'ESCRIBE TU LEGADO',
      ru: 'НАПИШИ СВОЮ ИСТОРИЮ',
      zh: '书写你的传奇',
      pt: 'ESCREVA SEU LEGADO',
      pl: 'NAPISZ SWOJĄ LEGENDĘ',
      tr: 'MİRASINI YAZ'
    } as T9,
    commander: {
      en: 'COMMANDER',
      de: 'KOMMANDANT',
      fr: 'COMMANDANT',
      es: 'COMANDANTE',
      ru: 'КОМАНДИР',
      zh: '指挥官',
      pt: 'COMANDANTE',
      pl: 'DOWÓDCA',
      tr: 'KOMUTAN'
    } as T9,
    createNation: {
      en: 'CREATE YOUR NATION',
      de: 'ERSCHAFFE DEINE NATION',
      fr: 'CRÉEZ VOTRE NATION',
      es: 'CREA TU NACIÓN',
      ru: 'СОЗДАЙ СВОЮ НАЦИЮ',
      zh: '创建你的国家',
      pt: 'CRIE SUA NAÇÃO',
      pl: 'STWÓRZ SWÓJ NARÓD',
      tr: 'ULUSUNU OLUŞTUR'
    } as T9,
  },

  // ==================== AUTH ====================
  auth: {
    login: {
      en: 'Login',
      de: 'Anmelden',
      fr: 'Connexion',
      es: 'Iniciar sesión',
      ru: 'Войти',
      zh: '登录',
      pt: 'Entrar',
      pl: 'Zaloguj',
      tr: 'Giriş'
    } as T9,
    register: {
      en: 'Register',
      de: 'Registrieren',
      fr: "S'inscrire",
      es: 'Registrarse',
      ru: 'Регистрация',
      zh: '注册',
      pt: 'Registrar',
      pl: 'Zarejestruj',
      tr: 'Kayıt'
    } as T9,
    logout: {
      en: 'Logout',
      de: 'Abmelden',
      fr: 'Déconnexion',
      es: 'Cerrar sesión',
      ru: 'Выйти',
      zh: '登出',
      pt: 'Sair',
      pl: 'Wyloguj',
      tr: 'Çıkış'
    } as T9,
    username: {
      en: 'Username',
      de: 'Benutzername',
      fr: "Nom d'utilisateur",
      es: 'Usuario',
      ru: 'Имя пользователя',
      zh: '用户名',
      pt: 'Usuário',
      pl: 'Nazwa użytkownika',
      tr: 'Kullanıcı adı'
    } as T9,
    password: {
      en: 'Password',
      de: 'Passwort',
      fr: 'Mot de passe',
      es: 'Contraseña',
      ru: 'Пароль',
      zh: '密码',
      pt: 'Senha',
      pl: 'Hasło',
      tr: 'Şifre'
    } as T9,
    confirmPassword: {
      en: 'Confirm Password',
      de: 'Passwort bestätigen',
      fr: 'Confirmer le mot de passe',
      es: 'Confirmar contraseña',
      ru: 'Подтвердите пароль',
      zh: '确认密码',
      pt: 'Confirmar senha',
      pl: 'Potwierdź hasło',
      tr: 'Şifreyi onayla'
    } as T9,
    noAccount: {
      en: "Don't have an account?",
      de: 'Noch kein Account?',
      fr: 'Pas encore de compte ?',
      es: '¿No tienes cuenta?',
      ru: 'Нет аккаунта?',
      zh: '没有账户？',
      pt: 'Não tem conta?',
      pl: 'Nie masz konta?',
      tr: 'Hesabınız yok mu?'
    } as T9,
    hasAccount: {
      en: 'Already have an account?',
      de: 'Bereits registriert?',
      fr: 'Déjà inscrit ?',
      es: '¿Ya tienes cuenta?',
      ru: 'Уже есть аккаунт?',
      zh: '已有账户？',
      pt: 'Já tem conta?',
      pl: 'Masz już konto?',
      tr: 'Zaten hesabınız var mı?'
    } as T9,
    loginFailed: {
      en: 'Login failed. Check your credentials.',
      de: 'Anmeldung fehlgeschlagen. Überprüfe deine Daten.',
      fr: 'Échec de connexion. Vérifiez vos identifiants.',
      es: 'Error al iniciar sesión. Verifica tus datos.',
      ru: 'Ошибка входа. Проверьте данные.',
      zh: '登录失败。请检查您的凭据。',
      pt: 'Falha no login. Verifique suas credenciais.',
      pl: 'Logowanie nie powiodło się. Sprawdź dane.',
      tr: 'Giriş başarısız. Bilgilerinizi kontrol edin.'
    } as T9,
    registerFailed: {
      en: 'Registration failed. Try a different username.',
      de: 'Registrierung fehlgeschlagen. Versuche einen anderen Benutzernamen.',
      fr: "Échec de l'inscription. Essayez un autre nom.",
      es: 'Error de registro. Prueba otro nombre.',
      ru: 'Ошибка регистрации. Попробуйте другое имя.',
      zh: '注册失败。请尝试其他用户名。',
      pt: 'Falha no registro. Tente outro nome.',
      pl: 'Rejestracja nie powiodła się. Spróbuj innej nazwy.',
      tr: 'Kayıt başarısız. Başka bir ad deneyin.'
    } as T9,
    commandCenter: {
      en: 'COMMAND CENTER ACCESS',
      de: 'KOMMANDOZENTRALE ZUGANG',
      fr: 'ACCÈS AU CENTRE DE COMMANDE',
      es: 'ACCESO AL CENTRO DE MANDO',
      ru: 'ДОСТУП К КОМАНДНОМУ ЦЕНТРУ',
      zh: '指挥中心访问',
      pt: 'ACESSO AO CENTRO DE COMANDO',
      pl: 'DOSTĘP DO CENTRUM DOWODZENIA',
      tr: 'KOMUTA MERKEZİ ERİŞİMİ'
    } as T9,
    createProfile: {
      en: 'CREATE YOUR COMMANDER PROFILE',
      de: 'ERSTELLE DEIN KOMMANDANTENPROFIL',
      fr: 'CRÉEZ VOTRE PROFIL DE COMMANDANT',
      es: 'CREA TU PERFIL DE COMANDANTE',
      ru: 'СОЗДАЙТЕ ПРОФИЛЬ КОМАНДИРА',
      zh: '创建指挥官档案',
      pt: 'CRIE SEU PERFIL DE COMANDANTE',
      pl: 'UTWÓRZ PROFIL DOWÓDCY',
      tr: 'KOMUTAN PROFİLİ OLUŞTUR'
    } as T9,
    enlistNow: {
      en: 'ENLIST NOW',
      de: 'JETZT EINSCHREIBEN',
      fr: "S'ENRÔLER",
      es: 'ALISTARSE',
      ru: 'ЗАПИСАТЬСЯ',
      zh: '立即注册',
      pt: 'ALISTAR-SE',
      pl: 'ZAPISZ SIĘ',
      tr: 'KAYIT OL'
    } as T9,
  },

  // ==================== COMMON ====================
  common: {
    loading: { en: 'Loading...', de: 'Lädt...', fr: 'Chargement...', es: 'Cargando...', ru: 'Загрузка...', zh: '加载中...', pt: 'Carregando...', pl: 'Ładowanie...', tr: 'Yükleniyor...' } as T9,
    error: { en: 'Error', de: 'Fehler', fr: 'Erreur', es: 'Error', ru: 'Ошибка', zh: '错误', pt: 'Erro', pl: 'Błąd', tr: 'Hata' } as T9,
    success: { en: 'Success', de: 'Erfolg', fr: 'Succès', es: 'Éxito', ru: 'Успех', zh: '成功', pt: 'Sucesso', pl: 'Sukces', tr: 'Başarı' } as T9,
    cancel: { en: 'Cancel', de: 'Abbrechen', fr: 'Annuler', es: 'Cancelar', ru: 'Отмена', zh: '取消', pt: 'Cancelar', pl: 'Anuluj', tr: 'İptal' } as T9,
    confirm: { en: 'Confirm', de: 'Bestätigen', fr: 'Confirmer', es: 'Confirmar', ru: 'Подтвердить', zh: '确认', pt: 'Confirmar', pl: 'Potwierdź', tr: 'Onayla' } as T9,
    save: { en: 'Save', de: 'Speichern', fr: 'Enregistrer', es: 'Guardar', ru: 'Сохранить', zh: '保存', pt: 'Salvar', pl: 'Zapisz', tr: 'Kaydet' } as T9,
    delete: { en: 'Delete', de: 'Löschen', fr: 'Supprimer', es: 'Eliminar', ru: 'Удалить', zh: '删除', pt: 'Excluir', pl: 'Usuń', tr: 'Sil' } as T9,
    close: { en: 'Close', de: 'Schließen', fr: 'Fermer', es: 'Cerrar', ru: 'Закрыть', zh: '关闭', pt: 'Fechar', pl: 'Zamknij', tr: 'Kapat' } as T9,
    back: { en: 'Back', de: 'Zurück', fr: 'Retour', es: 'Atrás', ru: 'Назад', zh: '返回', pt: 'Voltar', pl: 'Wstecz', tr: 'Geri' } as T9,
    next: { en: 'Next', de: 'Weiter', fr: 'Suivant', es: 'Siguiente', ru: 'Далее', zh: '下一步', pt: 'Próximo', pl: 'Dalej', tr: 'İleri' } as T9,
    skip: { en: 'Skip', de: 'Überspringen', fr: 'Passer', es: 'Saltar', ru: 'Пропустить', zh: '跳过', pt: 'Pular', pl: 'Pomiń', tr: 'Atla' } as T9,
    yes: { en: 'Yes', de: 'Ja', fr: 'Oui', es: 'Sí', ru: 'Да', zh: '是', pt: 'Sim', pl: 'Tak', tr: 'Evet' } as T9,
    no: { en: 'No', de: 'Nein', fr: 'Non', es: 'No', ru: 'Нет', zh: '否', pt: 'Não', pl: 'Nie', tr: 'Hayır' } as T9,
  },

  // ==================== GAME UI ====================
  game: {
    nation: { en: 'NATION', de: 'NATION', fr: 'NATION', es: 'NACIÓN', ru: 'НАЦИЯ', zh: '国家', pt: 'NAÇÃO', pl: 'NARÓD', tr: 'ULUS' } as T9,
    worldTime: { en: 'WORLD TIME', de: 'WELTZEIT', fr: 'HEURE MONDIALE', es: 'HORA MUNDIAL', ru: 'МИРОВОЕ ВРЕМЯ', zh: '世界时间', pt: 'HORA MUNDIAL', pl: 'CZAS ŚWIATOWY', tr: 'DÜNYA SAATİ' } as T9,
    commander: { en: 'COMMANDER', de: 'KOMMANDANT', fr: 'COMMANDANT', es: 'COMANDANTE', ru: 'КОМАНДИР', zh: '指挥官', pt: 'COMANDANTE', pl: 'DOWÓDCA', tr: 'KOMUTAN' } as T9,
    supremeCommander: { en: 'SUPREME COMMANDER', de: 'OBERBEFEHLSHABER', fr: 'COMMANDANT SUPRÊME', es: 'COMANDANTE SUPREMO', ru: 'ВЕРХОВНЫЙ ГЛАВНОКОМАНДУЮЩИЙ', zh: '最高指挥官', pt: 'COMANDANTE SUPREMO', pl: 'NAJWYŻSZY DOWÓDCA', tr: 'BAŞKOMUTAN' } as T9,
    strategicOverview: { en: 'STRATEGIC OVERVIEW', de: 'STRATEGISCHE ÜBERSICHT', fr: 'APERÇU STRATÉGIQUE', es: 'RESUMEN ESTRATÉGICO', ru: 'СТРАТЕГИЧЕСКИЙ ОБЗОР', zh: '战略概览', pt: 'VISÃO ESTRATÉGICA', pl: 'PRZEGLĄD STRATEGICZNY', tr: 'STRATEJİK BAKIŞ' } as T9,
    commandCenter: { en: 'COMMAND CENTER', de: 'KOMMANDOZENTRALE', fr: 'CENTRE DE COMMANDE', es: 'CENTRO DE MANDO', ru: 'КОМАНДНЫЙ ЦЕНТР', zh: '指挥中心', pt: 'CENTRO DE COMANDO', pl: 'CENTRUM DOWODZENIA', tr: 'KOMUTA MERKEZİ' } as T9,
    government: { en: 'GOVERNMENT', de: 'REGIERUNG', fr: 'GOUVERNEMENT', es: 'GOBIERNO', ru: 'ПРАВИТЕЛЬСТВО', zh: '政府', pt: 'GOVERNO', pl: 'RZĄD', tr: 'HÜKÜMET' } as T9,
    level: { en: 'LEVEL', de: 'LEVEL', fr: 'NIVEAU', es: 'NIVEL', ru: 'УРОВЕНЬ', zh: '等级', pt: 'NÍVEL', pl: 'POZIOM', tr: 'SEVİYE' } as T9,
    stability: { en: 'STABILITY', de: 'STABILITÄT', fr: 'STABILITÉ', es: 'ESTABILIDAD', ru: 'СТАБИЛЬНОСТЬ', zh: '稳定性', pt: 'ESTABILIDADE', pl: 'STABILNOŚĆ', tr: 'İSTİKRAR' } as T9,
    morale: { en: 'MORALE', de: 'MORAL', fr: 'MORAL', es: 'MORAL', ru: 'МОРАЛЬ', zh: '士气', pt: 'MORAL', pl: 'MORALE', tr: 'MORAL' } as T9,
    military: { en: 'MILITARY', de: 'MILITÄR', fr: 'MILITAIRE', es: 'MILITAR', ru: 'ВОЕННЫЙ', zh: '军事', pt: 'MILITAR', pl: 'WOJSKO', tr: 'ASKERİ' } as T9,
    // Resources
    capital: { en: 'CAPITAL', de: 'KAPITAL', fr: 'CAPITAL', es: 'CAPITAL', ru: 'КАПИТАЛ', zh: '资本', pt: 'CAPITAL', pl: 'KAPITAŁ', tr: 'SERMAYE' } as T9,
    money: { en: 'MONEY', de: 'GELD', fr: 'ARGENT', es: 'DINERO', ru: 'ДЕНЬГИ', zh: '资金', pt: 'DINHEIRO', pl: 'PIENIĄDZE', tr: 'PARA' } as T9,
    oil: { en: 'OIL', de: 'ÖL', fr: 'PÉTROLE', es: 'PETRÓLEO', ru: 'НЕФТЬ', zh: '石油', pt: 'PETRÓLEO', pl: 'ROPA', tr: 'PETROL' } as T9,
    steel: { en: 'STEEL', de: 'STAHL', fr: 'ACIER', es: 'ACERO', ru: 'СТАЛЬ', zh: '钢铁', pt: 'AÇO', pl: 'STAL', tr: 'ÇELİK' } as T9,
    food: { en: 'FOOD', de: 'NAHRUNG', fr: 'NOURRITURE', es: 'COMIDA', ru: 'ЕДА', zh: '食物', pt: 'COMIDA', pl: 'ŻYWNOŚĆ', tr: 'GIDA' } as T9,
    energy: { en: 'ENERGY', de: 'ENERGIE', fr: 'ÉNERGIE', es: 'ENERGÍA', ru: 'ЭНЕРГИЯ', zh: '能源', pt: 'ENERGIA', pl: 'ENERGIA', tr: 'ENERJİ' } as T9,
    uranium: { en: 'URANIUM', de: 'URAN', fr: 'URANIUM', es: 'URANIO', ru: 'УРАН', zh: '铀', pt: 'URÂNIO', pl: 'URAN', tr: 'URANYUM' } as T9,
    // Threats
    threatAnalysis: { en: 'THREAT ANALYSIS', de: 'BEDROHUNGSANALYSE', fr: 'ANALYSE DES MENACES', es: 'ANÁLISIS DE AMENAZAS', ru: 'АНАЛИЗ УГРОЗ', zh: '威胁分析', pt: 'ANÁLISE DE AMEAÇAS', pl: 'ANALIZA ZAGROŻEŃ', tr: 'TEHDİT ANALİZİ' } as T9,
    nuclear: { en: 'NUCLEAR', de: 'NUKLEAR', fr: 'NUCLÉAIRE', es: 'NUCLEAR', ru: 'ЯДЕРНЫЙ', zh: '核', pt: 'NUCLEAR', pl: 'NUKLEARNY', tr: 'NÜKLEER' } as T9,
    conventional: { en: 'CONVENTIONAL', de: 'KONVENTIONELL', fr: 'CONVENTIONNEL', es: 'CONVENCIONAL', ru: 'ОБЫЧНЫЙ', zh: '常规', pt: 'CONVENCIONAL', pl: 'KONWENCJONALNY', tr: 'KONVANSİYONEL' } as T9,
    cyber: { en: 'CYBER', de: 'CYBER', fr: 'CYBER', es: 'CIBER', ru: 'КИБЕР', zh: '网络', pt: 'CIBER', pl: 'CYBER', tr: 'SİBER' } as T9,
    hybrid: { en: 'HYBRID', de: 'HYBRID', fr: 'HYBRIDE', es: 'HÍBRIDO', ru: 'ГИБРИДНЫЙ', zh: '混合', pt: 'HÍBRIDO', pl: 'HYBRYDOWY', tr: 'HİBRİT' } as T9,
    activeOperations: { en: 'ACTIVE OPERATIONS', de: 'AKTIVE OPERATIONEN', fr: 'OPÉRATIONS ACTIVES', es: 'OPERACIONES ACTIVAS', ru: 'АКТИВНЫЕ ОПЕРАЦИИ', zh: '活跃行动', pt: 'OPERAÇÕES ATIVAS', pl: 'AKTYWNE OPERACJE', tr: 'AKTİF OPERASYONLAR' } as T9,
    // Command buttons
    armedForces: { en: 'ARMED FORCES', de: 'STREITKRÄFTE', fr: 'FORCES ARMÉES', es: 'FUERZAS ARMADAS', ru: 'ВООРУЖЁННЫЕ СИЛЫ', zh: '武装力量', pt: 'FORÇAS ARMADAS', pl: 'SIŁY ZBROJNE', tr: 'SİLAHLI KUVVETLER' } as T9,
    armyNavyAir: { en: 'Army • Navy • Air Force', de: 'Armee • Marine • Luftwaffe', fr: 'Armée • Marine • Aviation', es: 'Ejército • Marina • Fuerza Aérea', ru: 'Армия • Флот • ВВС', zh: '陆军 • 海军 • 空军', pt: 'Exército • Marinha • Força Aérea', pl: 'Armia • Marynarka • Lotnictwo', tr: 'Kara • Deniz • Hava' } as T9,
    nuclearDeterrence: { en: 'NUCLEAR DETERRENCE', de: 'NUKLEARWAFFEN', fr: 'DISSUASION NUCLÉAIRE', es: 'DISUASIÓN NUCLEAR', ru: 'ЯДЕРНОЕ СДЕРЖИВАНИЕ', zh: '核威慑', pt: 'DISSUASÃO NUCLEAR', pl: 'ODSTRASZANIE NUKLEARNE', tr: 'NÜKLEER CAYDIRICILIK' } as T9,
    strategicDeterrence: { en: 'Strategic Deterrence', de: 'Strategische Abschreckung', fr: 'Dissuasion Stratégique', es: 'Disuasión Estratégica', ru: 'Стратегическое сдерживание', zh: '战略威慑', pt: 'Dissuasão Estratégica', pl: 'Odstraszanie strategiczne', tr: 'Stratejik Caydırıcılık' } as T9,
    cyberWarfare: { en: 'CYBER WARFARE', de: 'CYBERKRIEG', fr: 'CYBERGUERRE', es: 'CIBERGUERRA', ru: 'КИБЕРВОЙНА', zh: '网络战', pt: 'GUERRA CIBERNÉTICA', pl: 'CYBERWOJNA', tr: 'SİBER SAVAŞ' } as T9,
    digitalOps: { en: 'Digital Operations', de: 'Digitale Operationen', fr: 'Opérations Numériques', es: 'Operaciones Digitales', ru: 'Цифровые операции', zh: '数字行动', pt: 'Operações Digitais', pl: 'Operacje cyfrowe', tr: 'Dijital Operasyonlar' } as T9,
    intelligence: { en: 'INTELLIGENCE', de: 'AUFKLÄRUNG', fr: 'RENSEIGNEMENT', es: 'INTELIGENCIA', ru: 'РАЗВЕДКА', zh: '情报', pt: 'INTELIGÊNCIA', pl: 'WYWIAD', tr: 'İSTİHBARAT' } as T9,
    espionage: { en: 'Secret Service & Espionage', de: 'Geheimdienst & Spionage', fr: 'Services Secrets & Espionnage', es: 'Servicios Secretos & Espionaje', ru: 'Спецслужбы и шпионаж', zh: '特工与间谍', pt: 'Serviços Secretos & Espionagem', pl: 'Służby i szpiegostwo', tr: 'Gizli Servis & Casusluk' } as T9,
    diplomacy: { en: 'DIPLOMACY', de: 'DIPLOMATIE', fr: 'DIPLOMATIE', es: 'DIPLOMACIA', ru: 'ДИПЛОМАТИЯ', zh: '外交', pt: 'DIPLOMACIA', pl: 'DYPLOMACJA', tr: 'DİPLOMASİ' } as T9,
    alliances: { en: 'Alliances & Treaties', de: 'Allianzen & Verträge', fr: 'Alliances & Traités', es: 'Alianzas & Tratados', ru: 'Альянсы и договоры', zh: '联盟与条约', pt: 'Alianças & Tratados', pl: 'Sojusze i traktaty', tr: 'İttifaklar & Antlaşmalar' } as T9,
    economy: { en: 'ECONOMY', de: 'WIRTSCHAFT', fr: 'ÉCONOMIE', es: 'ECONOMÍA', ru: 'ЭКОНОМИКА', zh: '经济', pt: 'ECONOMIA', pl: 'GOSPODARKA', tr: 'EKONOMİ' } as T9,
    resourcesTrade: { en: 'Resources & Trade', de: 'Ressourcen & Handel', fr: 'Ressources & Commerce', es: 'Recursos & Comercio', ru: 'Ресурсы и торговля', zh: '资源与贸易', pt: 'Recursos & Comércio', pl: 'Zasoby i handel', tr: 'Kaynaklar & Ticaret' } as T9,
    research: { en: 'RESEARCH', de: 'FORSCHUNG', fr: 'RECHERCHE', es: 'INVESTIGACIÓN', ru: 'ИССЛЕДОВАНИЯ', zh: '研究', pt: 'PESQUISA', pl: 'BADANIA', tr: 'ARAŞTIRMA' } as T9,
    techDev: { en: 'Technology & Development', de: 'Technologie & Entwicklung', fr: 'Technologie & Développement', es: 'Tecnología & Desarrollo', ru: 'Технологии и развитие', zh: '技术与开发', pt: 'Tecnologia & Desenvolvimento', pl: 'Technologia i rozwój', tr: 'Teknoloji & Geliştirme' } as T9,
    infrastructure: { en: 'INFRASTRUCTURE', de: 'INFRASTRUKTUR', fr: 'INFRASTRUCTURE', es: 'INFRAESTRUCTURA', ru: 'ИНФРАСТРУКТУРА', zh: '基础设施', pt: 'INFRAESTRUTURA', pl: 'INFRASTRUKTURA', tr: 'ALTYAPI' } as T9,
    buildProd: { en: 'Build & Production', de: 'Bauen & Produktion', fr: 'Construction & Production', es: 'Construcción & Producción', ru: 'Строительство и производство', zh: '建造与生产', pt: 'Construção & Produção', pl: 'Budowa i produkcja', tr: 'İnşaat & Üretim' } as T9,
    // Footer
    connectionStable: { en: 'CONNECTION STABLE', de: 'VERBINDUNG STABIL', fr: 'CONNEXION STABLE', es: 'CONEXIÓN ESTABLE', ru: 'СОЕДИНЕНИЕ СТАБИЛЬНО', zh: '连接稳定', pt: 'CONEXÃO ESTÁVEL', pl: 'POŁĄCZENIE STABILNE', tr: 'BAĞLANTI KARALI' } as T9,
    playersOnline: { en: 'PLAYERS ONLINE', de: 'SPIELER ONLINE', fr: 'JOUEURS EN LIGNE', es: 'JUGADORES EN LÍNEA', ru: 'ИГРОКОВ ОНЛАЙН', zh: '在线玩家', pt: 'JOGADORES ONLINE', pl: 'GRACZY ONLINE', tr: 'ÇEVRİMİÇİ OYUNCULAR' } as T9,
    warnings: { en: 'WARNINGS', de: 'WARNUNGEN', fr: 'AVERTISSEMENTS', es: 'ADVERTENCIAS', ru: 'ПРЕДУПРЕЖДЕНИЯ', zh: '警告', pt: 'AVISOS', pl: 'OSTRZEŻENIA', tr: 'UYARILAR' } as T9,
    comingSoon: { en: 'Coming Soon', de: 'In Entwicklung', fr: 'Bientôt disponible', es: 'Próximamente', ru: 'Скоро', zh: '即将推出', pt: 'Em breve', pl: 'Wkrótce', tr: 'Yakında' } as T9,
    moduleInDev: { en: 'This module is in development', de: 'Dieses Modul ist in Entwicklung', fr: 'Ce module est en développement', es: 'Este módulo está en desarrollo', ru: 'Этот модуль в разработке', zh: '此模块正在开发中', pt: 'Este módulo está em desenvolvimento', pl: 'Ten moduł jest w trakcie rozwoju', tr: 'Bu modül geliştirme aşamasında' } as T9,
  },

  // ==================== GOVERNMENTS ====================
  governments: {
    democracy: { en: 'DEMOCRACY', de: 'DEMOKRATIE', fr: 'DÉMOCRATIE', es: 'DEMOCRACIA', ru: 'ДЕМОКРАТИЯ', zh: '民主', pt: 'DEMOCRACIA', pl: 'DEMOKRACJA', tr: 'DEMOKRASİ' } as T9,
    dictatorship: { en: 'DICTATORSHIP', de: 'DIKTATUR', fr: 'DICTATURE', es: 'DICTADURA', ru: 'ДИКТАТУРА', zh: '独裁', pt: 'DITADURA', pl: 'DYKTATURA', tr: 'DİKTATÖRLÜK' } as T9,
    monarchy: { en: 'MONARCHY', de: 'MONARCHIE', fr: 'MONARCHIE', es: 'MONARQUÍA', ru: 'МОНАРХИЯ', zh: '君主制', pt: 'MONARQUIA', pl: 'MONARCHIA', tr: 'MONARŞİ' } as T9,
    communism: { en: 'COMMUNISM', de: 'KOMMUNISMUS', fr: 'COMMUNISME', es: 'COMUNISMO', ru: 'КОММУНИЗМ', zh: '共产主义', pt: 'COMUNISMO', pl: 'KOMUNIZM', tr: 'KOMÜNİZM' } as T9,
    theocracy: { en: 'THEOCRACY', de: 'THEOKRATIE', fr: 'THÉOCRATIE', es: 'TEOCRACIA', ru: 'ТЕОКРАТИЯ', zh: '神权政治', pt: 'TEOCRACIA', pl: 'TEOKRACJA', tr: 'TEOKRASİ' } as T9,
    oligarchy: { en: 'OLIGARCHY', de: 'OLIGARCHIE', fr: 'OLIGARCHIE', es: 'OLIGARQUÍA', ru: 'ОЛИГАРХИЯ', zh: '寡头政治', pt: 'OLIGARQUIA', pl: 'OLIGARCHIA', tr: 'OLİGARŞİ' } as T9,
  },

  // ==================== NATION CREATION ====================
  nationCreate: {
    title: { en: 'CREATE YOUR NATION', de: 'ERSCHAFFE DEINE NATION', fr: 'CRÉEZ VOTRE NATION', es: 'CREA TU NACIÓN', ru: 'СОЗДАЙ СВОЮ НАЦИЮ', zh: '创建你的国家', pt: 'CRIE SUA NAÇÃO', pl: 'STWÓRZ SWÓJ NARÓD', tr: 'ULUSUNU OLUŞTUR' } as T9,
    subtitle: { en: 'Forge your identity in the new world', de: 'Forme deine Identität in der neuen Welt', fr: 'Forgez votre identité dans le nouveau monde', es: 'Forja tu identidad en el nuevo mundo', ru: 'Создай свою идентичность в новом мире', zh: '在新世界锻造你的身份', pt: 'Forje sua identidade no novo mundo', pl: 'Wykuj swoją tożsamość w nowym świecie', tr: 'Yeni dünyada kimliğini oluştur' } as T9,
    nationName: { en: 'Nation Name', de: 'Nationenname', fr: 'Nom de la nation', es: 'Nombre de la nación', ru: 'Название нации', zh: '国家名称', pt: 'Nome da nação', pl: 'Nazwa narodu', tr: 'Ulus adı' } as T9,
    chooseGov: { en: 'Choose Government', de: 'Wähle Regierungsform', fr: 'Choisissez le gouvernement', es: 'Elige gobierno', ru: 'Выберите правление', zh: '选择政府', pt: 'Escolha governo', pl: 'Wybierz rząd', tr: 'Hükümet seç' } as T9,
    foundNation: { en: 'FOUND NATION', de: 'NATION GRÜNDEN', fr: 'FONDER LA NATION', es: 'FUNDAR NACIÓN', ru: 'ОСНОВАТЬ НАЦИЮ', zh: '建立国家', pt: 'FUNDAR NAÇÃO', pl: 'ZAŁÓŻ NARÓD', tr: 'ULUSU KUR' } as T9,
    founding: { en: 'FOUNDING...', de: 'GRÜNDE...', fr: 'FONDATION...', es: 'FUNDANDO...', ru: 'ОСНОВАНИЕ...', zh: '建立中...', pt: 'FUNDANDO...', pl: 'ZAKŁADANIE...', tr: 'KURULUYOR...' } as T9,
  },

  // ==================== MILITARY UNITS ====================
  units: {
    infantry: { en: 'Infantry', de: 'Infanterie', fr: 'Infanterie', es: 'Infantería', ru: 'Пехота', zh: '步兵', pt: 'Infantaria', pl: 'Piechota', tr: 'Piyade' } as T9,
    tank: { en: 'Tank', de: 'Panzer', fr: 'Char', es: 'Tanque', ru: 'Танк', zh: '坦克', pt: 'Tanque', pl: 'Czołg', tr: 'Tank' } as T9,
    artillery: { en: 'Artillery', de: 'Artillerie', fr: 'Artillerie', es: 'Artillería', ru: 'Артиллерия', zh: '炮兵', pt: 'Artilharia', pl: 'Artyleria', tr: 'Topçu' } as T9,
    fighter: { en: 'Fighter Jet', de: 'Kampfjet', fr: 'Chasseur', es: 'Caza', ru: 'Истребитель', zh: '战斗机', pt: 'Caça', pl: 'Myśliwiec', tr: 'Avcı Uçağı' } as T9,
    bomber: { en: 'Bomber', de: 'Bomber', fr: 'Bombardier', es: 'Bombardero', ru: 'Бомбардировщик', zh: '轰炸机', pt: 'Bombardeiro', pl: 'Bombowiec', tr: 'Bombardıman' } as T9,
    submarine: { en: 'Submarine', de: 'U-Boot', fr: 'Sous-marin', es: 'Submarino', ru: 'Подводная лодка', zh: '潜艇', pt: 'Submarino', pl: 'Okręt podwodny', tr: 'Denizaltı' } as T9,
    missile: { en: 'Missile', de: 'Rakete', fr: 'Missile', es: 'Misil', ru: 'Ракета', zh: '导弹', pt: 'Míssil', pl: 'Rakieta', tr: 'Füze' } as T9,
    nuke: { en: 'Nuclear Warhead', de: 'Atomsprengkopf', fr: 'Ogive nucléaire', es: 'Cabeza nuclear', ru: 'Ядерная боеголовка', zh: '核弹头', pt: 'Ogiva nuclear', pl: 'Głowica nuklearna', tr: 'Nükleer başlık' } as T9,
  },
};

export type TranslationKey = keyof typeof translations;
