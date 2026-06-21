// Helper to generate repetitive definitions structure safely to ensure complete data
const generateDefs = (prefix, arBase, frBase, enBase) => {
  return [1, 2, 3, 4].map(i => ({
    id: `${prefix}-def-${i}`,
    title: {
      ar: `${arBase} ${i}`,
      fr: `${frBase} ${i}`,
      en: `${enBase} ${i}`
    },
    description: {
      ar: `هذا هو التعريف القانوني التفصيلي لمصطلح ${arBase} ${i}. يغطي المبادئ الأساسية والتطبيق في النظام القضائي.`,
      fr: `Ceci est la définition juridique détaillée du terme ${frBase} ${i}. Il couvre les principes fondamentaux et l'application dans le système judiciaire.`,
      en: `This is the detailed legal definition for the term ${enBase} ${i}. It covers fundamental principles and application in the judicial system.`
    }
  }));
};

export const coursesData = [
  {
    id: 'private-criminal-law',
    title: {
      ar: 'القانون الجنائي الخاص',
      fr: 'Droit Pénal Privé',
      en: 'Private Criminal Law'
    },
    description: {
      ar: 'دراسة شاملة لمبادئ القانون الجنائي، الجرائم، والإجراءات القانونية.',
      fr: 'Étude complète des principes du droit pénal, des infractions et des procédures.',
      en: 'Comprehensive study of criminal law principles, offenses, and legal procedures.'
    },
    instructor: 'Dr. Jawhar Wafaa',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'pcl-1',
        title: { ar: 'المبادئ العامة', fr: 'Principes Généraux', en: 'General Principles' },
        description: { ar: 'مقدمة في القانون الجنائي الخاص.', fr: 'Introduction au droit pénal privé.', en: 'Introduction to private criminal law.' },
        videoUrl: 'https://www.youtube.com/watch?v=LjLiorD9tPw',
        definitions: [
  {
    id: '1',
    title: {
      ar: 'مفهوم القانون الجنائي', 
      fr: 'Concept de droit pénal',
      en: 'Concept of criminal law'
    
    },
    description: {
      ar:'القانون الجنائي (ويسمى أيضاً قانون العقوبات) هو مجموعة القواعد القانونية التي تحدد الأفعال المعتبرة جرائم، وتبين العقوبات أو التدابير الوقائية المقررة لمرتكبيها، بالإضافة إلى تنظيم الإجراءات الخاصة بملاحقتهم ومحاكمتهم.', 
      fr: 'Le droit pénal (également appelé droit des sanctions) est un ensemble de règles juridiques qui définissent les actes considérés comme des crimes, précisent les sanctions ou mesures préventives prévues pour leurs auteurs, et organisent les procédures de poursuite et de jugement.',
      en: 'Criminal law (also known as penal law) is a body of legal rules that define acts considered crimes, specify the sanctions or preventive measures prescribed for their perpetrators, and organize the procedures for their prosecution and trial.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' القانون الجنائي العام',
      fr: 'Droit Pénal Général',
      en: 'General Criminal Law'
    },
    description: {
      ar: 'يختص بالقواعد والنظريات العامة للجريمة (أركانها، أسباب الإباحة، موانع المسؤولية)، بالإضافة إلى الأحكام العامة للعقوبات (القصاص، الغرامات، التدابير الوقائية).',
      fr: 'Il traite des règles et théories générales du crime (ses éléments constitutifs, les causes d\'exonération, les obstacles à la responsabilité), ainsi que des dispositions générales sur les sanctions (châtiment, amendes, mesures préventives).',
      en: 'It deals with the general rules and theories of crime (its constituent elements, the causes of exemption, the obstacles to responsibility), as well as the general provisions on sanctions (punishment, fines, preventive measures).'
    }
  },
  {
    id: '3',
    title: {
      ar: ' القانون الجنائي الخاص',
      fr: 'Droit Pénal Privé',
      en: 'Private Criminal Law'
    },
    description: {
      ar: ' يحدد الأفعال التي تشكل جرائم بشكل دقيق ومفصل (كالسرقة، القتل، النصب) ويحدد العقوبة المخصصة لكل جريمة على حدة.',
      fr: 'Il définit de manière précise et détaillée les actes qui constituent des crimes spécifiques (comme le vol, le meurtre, la fraude) et précise la sanction prévue pour chaque crime en particulier.',
      en: 'It precisely and thoroughly defines the acts that constitute specific crimes (such as theft, murder, fraud) and specifies the penalty prescribed for each crime in particular.'
    }
  },
  {
    id: '4',
    title: {
      ar: 'قانون المسطرة الجنائية',
      fr: 'Code de procédure pénale',
      en: 'Code of criminal procedure'
    },
    description: {
      ar: ' يضم القواعد الشكلية والإجرائية التي تنظم كيفية البحث والتحقيق مع المشتبه بهم، والمحاكمة، وكيفية تنفيذ العقوبات.',
      fr: 'Il contient les règles formelles et procédurales qui réglementent la manière de mener les enquêtes et les investigations contre les suspects, le processus de jugement, et la mise en œuvre des sanctions.',
      en: 'It contains the formal and procedural rules that govern the manner of conducting investigations and inquiries against suspects, the trial process, and the implementation of sanctions.'
    }
  }
]
      },
      {
        id: 'pcl-2',
        title: { ar: 'الجرائم ضد الأشخاص', fr: 'Crimes Contre les Personnes', en: 'Crimes Against Persons' },
        description: { ar: 'تحليل الجرائم التي تستهدف الأفراد.', fr: 'Analyse des crimes ciblant les individus.', en: 'Analysis of crimes targeting individuals.' },
         videoUrl: 'https://www.youtube.com/watch?v=k1MKXAnyjDU&list=PLqtA0-aQZf9qyg5zjK_eiHYkEA_VUbLBY&index=2',
       definitions: [
  {
    id: '1',
    title: {
      ar: 'الجريمة',
      fr: 'Crime',
      en: 'Crime'
    },
    description: {
      ar: 'الجريمة هي كل فعل (أو امتناع عن فعل) يُخالف القواعد والنصوص القانونية، ويُشكل خطراً على استقرار المجتمع، مما يستوجب إقرار عقوبة جنائية أو تدبير وقائي في حق مرتكبه.',
      fr: 'Le crime est tout acte (ou omission) qui viole les règles et textes juridiques, constituant un danger pour la stabilité de la société, nécessitant l\'imposition d\'une sanction pénale ou d\'une mesure préventive à l\'encontre de son auteur.',
      en: 'A crime is any act (or omission) that violates legal rules and texts, posing a danger to societal stability, warranting the imposition of a criminal penalty or preventive measure against its perpetrator.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'الجرائم الماسة بالحياة',
      fr: 'Crimes Affectant la Vie',
      en: 'Crimes Against Life'
    },
    description: {
      ar: 'القتل العمد: ويُقصد به إزهاق روح إنسان عن قصد وتوافر أركان القصد الجنائي (العلم والإرادة).التسميم: وهو جريمة مستقلة وملحقة بالقتل العمد، تتميز باستخدام مواد قاتلة أياً كانت طبيعتها وطريقة إعطائها.القتل غير العمد (الخطأ): ويحدث نتيجة الإهمال، الرعونة، عدم الاحتياط، أو عدم مراعاة النظم والقوانين.',
      fr: ' Homicide volontaire : Il s’agit du fait d’ôter délibérément la vie à un être humain, lorsque les éléments constitutifs de l’intention criminelle (connaissance et volonté) sont présents. Empoisonnement : Il s’agit d’un crime distinct, lié à l’homicide volontaire, caractérisé par l’utilisation de substances mortelles de toute nature ou par tout mode d’administration. Homicide involontaire (erreur) : Il survient par négligence, imprudence, manque de prudence ou non-respect des règlements et des lois.',
      en: 'Intentional killing: This refers to the deliberate taking of a human life, where the elements of criminal intent (knowledge and will) are present. Poisoning: This is a separate crime, related to intentional killing, characterized by the use of lethal substances of any nature or method of administration. Unintentional killing (error): This occurs as a result of negligence, recklessness, lack of caution, or failure to observe regulations and laws.'
   }
    },
  {
    id: '3',
    title: {
      ar: 'الجرائم الماسة بالسلامة الجسدية والصحة',
      fr: 'Crimes affectant la vie et la santé.',
      en: 'Crimes affecting life and health.'
    },
    description: {
      ar: 'الضرب والجرح العمديان: ويتم تقييم جسامتهما بناءً على نوع السلاح المستخدم، ومدة العجز البدني (المرض أو عدم القدرة على العمل)، وما إذا كان هناك سبق إصرار أو ترصد.الضرب والجرح غير العمديين: ويقعان بسبب الخطأ غير العمدي ويفضيان إلى عجز أو أضرار جسدية.جريمة الإجهاض: تعد من الجرائم الماسة بسلامة الجنين وحقه في الحياة، وتُعاقب عليها القوانين الجنائية باستثناء حالات محددة يبيحها القانون (مثل الحفاظ على حياة الأم)',
      fr: 'Les blessures volontaires et les coups : leur évaluation se fait selon le type d\'arme utilisée, la durée de l\'incapacité physique (maladie ou incapacité à travailler), et si des circonstances aggravantes sont présentes. Les blessures involontaires : elles surviennent à cause d\'une erreur non intentionnelle et peuvent entraîner une incapacité ou des dommages corporels. Le crime d\'avortement : il fait partie des crimes affectant la vie du fœtus et son droit à la vie, et est sanctionné par les lois pénales sauf dans certains cas prévus par la loi (comme la préservation de la vie de la mère).',
      en: 'Intentional assault and battery: Their severity is assessed based on the type of weapon used, the duration of physical incapacity (illness or inability to work), and whether there are aggravating circumstances. Unintentional assault and battery: These occur due to unintentional error and can lead to incapacity or bodily harm. The crime of abortion: It is considered a crime affecting the life of the fetus and its right to life, and is punishable under criminal law except in certain cases permitted by law (such as preserving the life of the mother).'
    }
  },
  {
    id: '4',
    title: {
      ar: 'جرائم الاعتداء على الشرف والاعتبار (والحريات)',
            fr: 'Crimes contre la dignité et le respect (et les libertés)',
      en: ' Crimes against dignity and respect (and freedoms)'
    },
    description: {
      ar: 'السب والقذف: وهما اعتداءان لفظيان أو كتابيان يمسّان بكرامة وشرف الأشخاص.الخطف والاحتجاز: ويشمل القبض على الأشخاص أو حجزهم دون وجه حق أو خارج الحالات التي يجيزها القانون، مع تشديد العقوبة في حالات التهديد أو انتحال الصفة.الإتجار بالبشر: وتُعد من الجرائم الحديثة العابرة للحدود وتُصنف ضمن الجنايات الخطيرة.',
      fr: ' L\'insulte et la diffamation : ce sont des atteintes verbales ou écrites qui portent atteinte à la dignité et à l\'honneur des individus. L\'enlèvement et la détention : cela inclut l\'arrestation ou la détention de personnes sans justification légale ou en dehors des cas autorisés par la loi, avec une aggravation de la peine en cas de menace ou d\'usurpation d\'identité. La traite des êtres humains : il s\'agit de crimes récents transfrontaliers classés parmi les délits graves.',
      en: 'Insult and defamation: These are verbal or written offenses that harm the dignity and honor of individuals. Kidnapping and unlawful detention: This includes arresting or detaining individuals without legal justification or outside the cases permitted by law, with increased penalties in cases of threats or impersonation. Human trafficking: This is a recent transnational crime classified among serious felonies.'
    }
    
  },
  {
    id: '5',
    title: {
      ar: 'الجرائم الماسة بالحرية والشرف (الجرائم الجنسية)',
            fr: 'Crimes contre la liberté et l\'honneur (crimes sexuels)',
      en: ' Crimes against freedom and honor (sexual crimes)'
    },
    description: {
      ar: 'الاغتصاب: مواقعة أنثى بغير رضاها.هتك العرض: الأفعال الجنسية المرتكبة برضا أو بدونه إذا توافرت ظروف معينة (مثل استضعاف القاصرين). التحرش الجنسي: أي سلوك جنسي غير مرغوب فيه، سواء كان لفظياً أو جسدياً، يهدف إلى إهانة أو تهديد الشخص المستهدف.',
      fr: 'Le viol : avoir des relations sexuelles avec une femme sans son consentement. L\'atteinte à la pudeur : les actes sexuels commis avec ou sans consentement si certaines circonstances sont présentes (comme l\'exploitation des mineurs). Le harcèlement sexuel : tout comportement sexuel non désiré, qu\'il soit verbal ou physique, visant à humilier ou menacer la personne ciblée.',
      en: 'Rape: Sexual intercourse with a female without her consent. Indecent assault: Sexual acts committed with or without consent if certain circumstances are present (such as the vulnerability of minors).'
    }
    
  },
  {
    id: '6',
    title: {
      ar: ' الجرائم المستحدثة ضد الأشخاص',
            fr: 'Crimes nouveaux contre les personnes',
      en: ' New crimes against persons'
    },
    description: {
      ar: 'الاتجار بالبشر: استغلال الأفراد في أعمال قسرية أو بغاء أو نزع أعضاء.المشاركة في المشاجرات والعنف الجماعي.',
      fr: ' La traite des êtres humains : exploitation des individus dans le travail forcé, la prostitution ou le prélèvement d\'organes. Participation à des bagarres et à la violence de groupe.',
      en: 'Human trafficking: Exploitation of individuals in forced labor, prostitution, or organ harvesting. Participation in fights and group violence.'
    }
    
  }
]
      
      },
      {
        id: 'pcl-3',
        title: { ar: 'الجرائم ضد الممتلكات', fr: 'Crimes Contre les Biens', en: 'Crimes Against Property' },
         videoUrl: 'https://www.youtube.com/watch?v=GAMJU3DudKY',
        description: { ar: 'السرقة والاحتيال وغيرها من الجرائم المالية.', fr: 'Vol, fraude et autres crimes financiers.', en: 'Theft, fraud, and other financial crimes.' },
        definitions: [
          {
            id: '1',
            title: {
              ar: 'الجرائم ضد الممتلكات',
              fr: 'Crimes Contre les Biens',
              en: 'Crimes Against Property'
            },
            description: {
              ar: 'السرقة: الاستيلاء على مال منقول مملوك للغير بنية تملكه.السطو: سرقة ممتلكات أو أموال مقرونة باستخدام العنف أو التهديد.خيانة الأمانة: استيلاء الجاني على أموال أو منقولات سُلّمت إليه بموجب عقد أو اتفاق (كالأمانة أو الإيجار) وقيامه بتبديدها أو إنكارها.التخريب والحرق العمد: إلحاق الضرر المتعمد بالممتلكات العامة أو الخاصة (المنازل، السيارات، المباني الحكومية).',
              fr: 'Vol : s\'approprier un bien meuble appartenant à autrui avec l\'intention de le posséder. Cambriolage : vol de biens ou d\'argent accompagné de violence ou de menace. Abus de confiance : appropriation par le délinquant de biens ou d\'argent qui lui ont été confiés en vertu d\'un contrat ou d\'un accord (comme la fiducie ou la location) et sa dissipation ou son déni. Vandalisme et incendie criminel : causer intentionnellement des dommages aux biens publics ou privés (maisons, voitures, bâtiments gouvernementaux).',
              en: 'Theft: The act of taking possession of movable property belonging to another with the intent to possess it. Robbery: The theft of property or money accompanied by the use of violence or threats. Breach of trust: The act of the perpetrator taking possession of money or movable property entrusted to him under a contract or agreement (such as a trust or lease) and then misappropriating or denying it. Vandalism and arson: The deliberate damage inflicted on public or private property (homes, cars, government buildings).'
            }
          },
          {
            id: '2',
            title: {
              ar: 'الاحتيال (النصب والاحتيال)',
              fr: 'Fraude (escroquerie et tromperie)',
              en: 'Fraud (Scam and Deception)'
            },
            description: {
              ar: 'الاحتيال المالي والإلكتروني: استخدام وسائل الاتصال والإنترنت لخداع الضحايا والحصول على بياناتهم البنكية.التزوير والتزييف: إنشاء أو تعديل مستندات وعقود أو تزييف العملات بغرض الكسب غير المشروع.',
              fr: 'Fraude financière et électronique : utilisation des moyens de communication et d\'Internet pour tromper les victimes et obtenir leurs données bancaires. Falsification et falsification : création ou modification de documents et d\'accords ou falsification de monnaies dans le but de réaliser un gain illégitime.',
              en: 'Financial and electronic fraud: Using communication means and the internet to deceive victims and obtain their banking information. Counterfeiting and falsification: Creating or modifying documents and contracts or counterfeiting money with the aim of achieving illegitimate gains.'
            }
          },
          {
            id: '3',
            title: {
              ar: 'الجرائم المالية (الاقتصادية)',
              fr: 'Crimes financiers/économiques',
              en: 'Financial/Economic Crimes'
            },
            description: {
              ar: 'غسل الأموال: إخفاء المصدر غير المشروع للأموال الناتجة عن جرائم سابقة (مثل تجارة المخدرات أو الاحتيال) وإدخالها في النظام المالي لتبدو وكأنها مشروعة.الاختلاس: الاستيلاء غير القانوني على أموال أو أصول تمت إدارتها أو الوصول إليها بحكم الوظيفة أو العمل المؤسسي.الرشوة والفساد: استغلال النفوذ الوظيفي للحصول على منفعة مالية أو مادية بطرق غير قانونية.',
              fr: ' Blanchiment d\'argent : dissimulation de l\'origine illégale des fonds provenant de crimes antérieurs (comme le trafic de drogue ou la fraude) et leur introduction dans le système financier pour les faire paraître légitimes. Détournement de fonds : appropriation illégale de fonds ou d\'actifs gérés ou accessibles en raison d\'une fonction ou d\'un emploi institutionnel. Corruption et pots-de-vin : exploitation de l\'influence professionnelle pour obtenir un avantage financier ou matériel par des moyens illégaux.',
              en: ' Money laundering: Concealing the illegal origin of funds derived from previous crimes (such as drug trafficking or fraud) and introducing them into the financial system to make them appear legitimate. Embezzlement: The illegal appropriation of funds or assets managed or accessed due to a position or institutional employment. Bribery and corruption: Exploiting professional influence to obtain financial or material benefits through illegal means.'
            }
          },
          {
            id: '4',
            title: {
              ar: ' العقوبات وإثبات الجرائم',
              fr: ' Sanctions et preuve des crimes',
              en: ' Sanctions and Proof of Crimes'
            },
            description: {
              ar: 'تتباين العقوبات بين الغرامة المالية، السجن (الذي قد تتضاعف مدته في حال اقتران الجريمة بظروف مشددة مثل استخدام السلاح، أو تعدد الجناة، أو تنفيذها ليلاً)، وإلزام الجاني برد الأموال أو التعويض. ويتطلب إثبات هذه الجرائم في المحاكم جمع أدلة قاطعة مثل:المستندات والعقود المزورة.التسجيلات الصوتية أو الرسائل النصية المتبادلة.شهادات الشهود.',
              fr: ' Les sanctions varient, allant de l\'amende à l\'emprisonnement (qui peut être augmenté si le crime est accompagné de circonstances aggravantes telles que l\'utilisation d\'une arme, la multiplicité des auteurs ou la commission de nuit), et l\'obligation pour l\'auteur de rembourser l\'argent ou de fournir une compensation. La preuve de ces crimes devant les tribunaux nécessite la collecte de preuves concluantes telles que : documents et contrats falsifiés ; enregistrements audio ou messages texte échangés ; et témoignages de témoins.',
              en: 'Penalties vary, ranging from fines to imprisonment (which may be increased if the crime is accompanied by aggravating circumstances such as the use of a weapon, multiple perpetrators, or being committed at night), and requiring the perpetrator to repay money or provide compensation. Proving these crimes in court requires gathering conclusive evidence such as: forged documents and contracts; audio recordings or text messages exchanged; and witness testimonies.'
            }
          }
        ]
      },
      {
        id: 'pcl-4',
        title: { ar: 'الجرائم الاقتصادية والمالية', fr: 'Crimes Économiques/Financiers', en: 'Economic/Financial Crimes' },
         videoUrl: 'hhttps://www.youtube.com/watch?v=2jkIGcAUzko',
        description: { ar: 'جرائم الشركات والاختلاس.', fr: 'Crimes d\'entreprise et détournement.', en: 'Corporate crimes and embezzlement.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'جرائم الشركات',
      fr: 'Crimes d\'entreprise',
      en: 'Corporate Crimes'
    },
    description: {
      ar: 'وهي الأنشطة غير المشروعة التي ترتكبها الكيانات التجارية أو موظفوها، وتتضمن:التلاعب المالي: تحريف البيانات والتقارير المالية لتضليل المستثمرين والجهات الرقابية.الاحتيال التجاري: ترويج منتجات أو خدمات بمعلومات مضللة، أو التحايل في العقود.غسل الأموال: إخفاء مصدر الأموال غير المشروعة وإدخالها في دورة الاقتصاد الرسمي.التهرب الضريبي: التحايل لعدم دفع الضرائب المستحقة للجهات الحكومية.الرشوة والفساد: تقديم أو قبول مزايا غير مستحقة لتسهيل أعمال تجارية.التلاعب بالأسواق: استغلال المعلومات الداخلية غير المُعلنة للتأثير على أسعار الأسهم في البورصة.',
      fr: ' Ce sont des activités illégales commises par des entreprises ou leurs employés, comprenant : Manipulation financière : falsification de données et de rapports financiers pour tromper les investisseurs et les régulateurs. Fraude commerciale : promotion de produits ou services avec des informations trompeuses, ou manipulation de contrats. Blanchiment d\'argent : dissimulation de l\'origine des fonds illicites et leur introduction dans l\'économie formelle. Évasion fiscale : éviter de payer les impôts dus aux entités gouvernementales. Corruption et pots-de-vin : offrir ou accepter des avantages indus pour faciliter les transactions commerciales. Manipulation du marché : exploitation d\'informations privilégiées non divulguées pour influencer les prix des actions en bourse.',
      en: 'These are illegal activities committed by businesses or their employees, including: Financial manipulation: falsifying financial data and reports to mislead investors and regulators. Commercial fraud: promoting products or services with misleading information or manipulating contracts. Money laundering: concealing the source of illicit funds and introducing them into the formal economy. Tax evasion: evading taxes owed to government entities. Bribery and corruption: offering or accepting undue advantages to facilitate business transactions. Market manipulation: exploiting undisclosed insider information to influence stock prices on the stock exchange.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'جريمة الاختلاس',
      fr: 'Détournement de fonds',
      en: 'Embezzlement Crime'
    },
    description: {
      ar: 'الاختلاس هو الاستيلاء غير القانوني على أموال أو ممتلكات وُضعت في عهدة شخص ما بحكم وظيفته أو منصبه.طبيعة الجريمة: تقع عادةً من قِبل موظفين أو مسؤولين في مواقع ثقة (سواء في القطاع العام أو الخاص).الأساليب المستخدمة: التلاعب في السجلات المحاسبية، تزوير الفواتير، تحويل مبالغ نقدية لحسابات شخصية، أو سرقة أصول الشركة.التأثير: تُلحق خسائر مادية فادحة بالمؤسسات، وقد تؤدي إلى إفلاس الشركات وتشويه سمعتها في السوق.',
      fr: 'Le détournement de fonds consiste à s\'approprier illégalement des ressources ou des biens confiés à une personne en vertu de son poste ou de sa fonction. Nature du crime: il se produit généralement par des employés ou des responsables dans des postes de confiance (que ce soit dans le secteur public ou privé). Méthodes utilisées: manipulation des registres comptables, falsification des factures, transfert de fonds vers des comptes personnels, ou vol d\'actifs de l\'entreprise. Impact: cela cause des pertes financières considérables aux institutions, et peut entraîner la faillite des entreprises et nuire à leur réputation sur le marché.',
      en: 'Embezzlement is the unlawful appropriation of funds or assets placed in one\'s trust by virtue of their position or role. Nature of the crime: it typically occurs at the hands of employees or officials in positions of trust (whether in the public or private sector). Methods used: manipulation of accounting records, falsification of invoices, transfer of cash to personal accounts, or theft of company assets. Impact: it causes substantial financial losses to institutions and can lead to corporate bankruptcy and damage to their reputation in the market.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'العقوبات التكميلية والتبعية',
      fr: 'Sanctions complémentaires et accessoires',
      en: 'Additional and Accessory Penalties'
    },
    description: {
      ar: 'إلى جانب العقوبات السالبة للحرية (السجن)، غالباً ما تُقرر المحاكم عقوبات إضافية تشمل:المصادرة: حجز الأموال والممتلكات الناتجة عن الجريمة.الحرمان من الحقوق المدنية: المنع من إدارة الشركات أو تولي الوظائف العامة.إغلاق الشركات أو تصفيتها: في حال ثبوت استخدامها كواجهة للجرائم.نشر الحكم: التشهير العلني بمرتكب الجريمة في وسائل الإعلام لردع الآخرين.',
      fr: 'En plus des sanctions privatives de liberté (emprisonnement), les tribunaux imposent souvent des sanctions supplémentaires telles que : confiscation : saisie des fonds et biens résultant du crime. Privation des droits civiques : interdiction de gérer des entreprises ou d\'occuper des fonctions publiques. Fermeture ou liquidation d\'entreprises : en cas de preuve de leur utilisation comme façade pour les crimes. Publication du jugement : humiliation publique du criminel dans les médias pour dissuader les autres.',
      en: 'In addition to penalties that deprive liberty (imprisonment), courts often impose additional sanctions such as: confiscation: seizure of funds and assets resulting from the crime. Deprivation of civil rights: prohibition on managing companies or holding public offices. Closure or liquidation of companies: in cases where their use is proven as a facade for crimes. Publication of the judgment: public humiliation of the criminal in the media to deter others.'
    }
  },
  {
    id: '4',
    title: {
     ar: 'العقوبة',
      fr: 'Peine',
      en: 'Punishment'
    },
    description: {
      ar: 'تُعاقب الجرائم الاقتصادية وجرائم الشركات والاختلاس بعقوبات صارمة تشمل السجن لمدد تتراوح بين بضعة أشهر وتصل إلى 15 عاماً، بالإضافة إلى غرامات مالية باهظة قد تعادل ضعف المبلغ المختلس. تهدف هذه العقوبات إلى ردع الجناة وحماية الاقتصاد الوطني والاستثمارات من الممارسات غير المشروعة.',
      fr: ' Les crimes économiques, les crimes d\'entreprise et le détournement de fonds sont punis de sanctions sévères comprenant des peines d\'emprisonnement allant de quelques mois à 15 ans, ainsi que des amendes substantielles pouvant atteindre le double du montant détourné. Ces sanctions visent à dissuader les délinquants et à protéger l\'économie nationale et les investissements contre les pratiques illégales.',
      en: '   Economic crimes, corporate crimes, and embezzlement are punished with severe penalties including imprisonment ranging from a few months to 15 years, as well as substantial fines that can amount to double the embezzled amount. These penalties aim to deter offenders and protect the national economy and investments from illegal practices.'
    }
  }
]
      },
      {
        id: 'pcl-5',
        title: { ar: 'الجرائم الإلكترونية', fr: 'Cybercriminalité', en: 'Cybercrime' },
         videoUrl: 'https://www.youtube.com/watch?v=WJUqWtGWjCQ&t=466s',
        description: { ar: 'القانون الجنائي في الفضاء الرقمي.', fr: 'Le droit pénal dans l\'espace numérique.', en: 'Criminal law in the digital space.' },
        definitions: [
          {
            id: '1',
            title: {
              ar: 'الإطار التجريمي للجرائم الإلكترونية',
              fr: 'Cadre juridique des crimes cyber',
              en: 'Legal Framework for Cyber Crimes'
            },
            description: {
              ar: 'نظراً لتطور الوسائط الرقمية، تدخلت التشريعات الجنائية لتجريم الأفعال المستحدثة، ومن أبرزها:جرائم المساس بنظم المعالجة الآلية: وتشمل الدخول غير المصرح به للأنظمة، اعتراض البيانات، والتلاعب بها أو إتلافها.الاحتيال والسرقة الإلكترونية: تُكيّف عمليات النصب والاحتيال الرقمي، الاحتيال المالي، وسرقة الهوية ضمن جرائم النصب المالي.الجرائم الماسة بالحياة الاعتبارية والشخصية: مثل السب والقذف، والتشهير، والابتزاز الإلكتروني.',
              fr: ' En raison de l\'évolution des médias numériques, les législations pénales sont intervenues pour criminaliser les actes émergents, parmi lesquels : Crimes affectant les systèmes de traitement automatisé : cela inclut l\'accès non autorisé aux systèmes, l\'interception des données, leur manipulation ou leur destruction. Fraude et vol électroniques : les opérations d\'escroquerie et de fraude numérique, la fraude financière et le vol d\'identité sont adaptées aux crimes de fraude financière. Crimes affectant la vie personnelle et la réputation : tels que l\'insulte et la diffamation, la diffamation et le chantage électronique.',
              en: ' Due to the evolution of digital media, criminal legislation has intervened to criminalize emerging acts, among which are: Crimes affecting automated processing systems: this includes unauthorized access to systems, data interception, manipulation, or destruction. Electronic fraud and theft: digital scams and fraud, financial fraud, and identity theft are adapted to financial fraud crimes. Crimes affecting personal life and reputation: such as insult and defamation, slander, and electronic blackmail.'
            }
          },
          {
            id: '2',
            title: {
              ar:'التحديات التي تواجه القانون الجنائي الرقمي',
              fr: ' Défis du droit pénal numérique',
              en: ' Challenges Facing Digital Criminal Law'
            },
            description: {
              ar: 'الطبيعة العابرة للحدود: صعوبة تتبع الجناة بسبب غياب الحدود الجغرافية للشبكة، مما يتطلب تعاوناً دولياً واتفاقيات مشتركة.الإثبات الرقمي: صعوبة إثبات القصد الجنائي، وجمع الأدلة الرقمية التي يسهل إتلافها أو إخفاؤها.تخفي الهوية: استخدام تقنيات متطورة مثل التشفير لإخفاء هويات مرتكبي الجرائم السيبرانية.',
              fr: 'La nature transnationale de la cybercriminalité : la difficulté à identifier les auteurs d’infractions en raison de l’absence de frontières géographiques rend nécessaire la coopération et les accords internationaux. Preuves numériques : la difficulté à prouver l’intention criminelle et à recueillir des preuves numériques, facilement détruites ou dissimulées. Anonymat : le recours à des technologies sophistiquées telles que le chiffrement pour masquer l’identité des cybercriminels. ',
              en: 'The transnational nature of cybercrime: the difficulty in tracking perpetrators due to the lack of geographical boundaries, necessitating international cooperation and agreements. Digital evidence: the difficulty in proving criminal intent and collecting digital evidence, which is easily destroyed or concealed. Anonymity: the use of sophisticated technologies such as encryption to conceal the identities of cybercriminals. '
            }
          },
          {
            id: '3',
            title: {
              ar: 'أدوات التحقيق والأدلة الرقمية',
              fr: 'Outils d\'enquête et preuves numériques',
              en: 'Investigation Tools and Digital Evidence'
            },
            description: {
              ar: 'تم تعديل قوانين المسطرة الجنائية لتشمل آليات التفتيش الرقمي، والاعتراض القانوني للاتصالات، والتنصت الإلكتروني، وتفريغ البيانات المخزنة كأدلة مادية يعتد بها أمام القضاء.',
              fr: 'Les lois sur la procédure pénale ont été modifiées pour inclure les mécanismes d\'enquête numérique, les objections juridiques aux communications, l\'écoute électronique, et le vidage des données stockées comme preuves matérielles acceptées devant le tribunal.',
              en: 'Laws on criminal procedure have been modified to include digital investigation mechanisms, legal objections to communications, electronic surveillance, and the extraction of stored data as admissible physical evidence in court.'
            }
          },
          {
            id: '4',
            title: {
              ar: 'الجرائم المالية والاحتيالية',
              fr: 'Fraudes financières et escroqueries',
              en: 'Financial Crimes and Fraud'
            },
            description: {
              ar: 'تستهدف هذه الجرائم الاستيلاء على الأموال والممتلكات رقمياً:التصيد والاحتيال الإلكتروني: استخدام مواقع مزيفة أو رسائل بريد إلكتروني احتيالية لسرقة بيانات الدخول المصرفية.سرقة البيانات البنكية: نسخ أو تزوير بيانات البطاقات الائتمانية واستخدامها في عمليات شراء غير مشروعة.التلاعب المالي الرقمي: إجراء تحويلات غير مشروعة عبر استغلال ثغرات في أنظمة الدفع الإلكتروني.',
              fr: 'Les fraudes financières et les escroqueries visent à s\'approprier illégalement des biens et des actifs numériques. Le phishing et l\'escroquerie en ligne consistent à utiliser des sites web falsifiés ou des courriels trompeurs pour voler les informations d\'identification bancaires. Le vol de données bancaires implique la copie ou la falsification de données de cartes de crédit pour les utiliser dans des transactions non autorisées. La manipulation financière numérique consiste à effectuer des transferts illégaux en exploitant les vulnérabilités des systèmes de paiement électronique.',
              en: 'These crimes target the illegal appropriation of assets and property in digital form: online phishing and fraud: using fake websites or deceptive emails to steal banking login information. Bank data theft: copying or forging credit card data for use in unauthorized purchases. Digital financial manipulation: conducting unauthorized transfers by exploiting vulnerabilities in electronic payment systems.'
            }
          },
          {
            id: '5',
            title: {
              ar: ' جرائم الاعتداء على الأشخاص والحياة الخاصة',
              fr: ' Crimes contre les personnes et la vie privée',
              en: 'Crimes against persons and private life'
            },
            description: {
              ar: 'تحدث هذه الجرائم عبر منصات التواصل الاجتماعي وتطبيقات المراسلة وتشمل:التشهير والسب الإلكتروني: نشر ادعاءات كاذبة أو عبارات مسيئة بقصد المساس بالشرف أو الاعتبار.المس بالحياة الخاصة: التقاط، تسجيل، أو بث صور أو أقوال شخصية دون موافقة أصحابها.الابتزاز الإلكتروني: تهديد الضحية بنشر صور أو معلومات حساسة مقابل الحصول على مبالغ مالية أو تحقيق مكاسب غير مشروعة.',
              fr: 'Les crimes contre les personnes et la vie privée se produisent sur les plateformes de réseaux sociaux et dans les applications de messagerie, notamment : la diffamation et l\'insulte en ligne : la diffusion de déclarations fausses ou d\'affirmations offensantes dans le but de nuire à la réputation ou à l\'estime de soi. Le harcèlement de la vie privée : la capture, l\'enregistrement ou la diffusion d\'images ou de déclarations personnelles sans le consentement de leurs propriétaires. Le chantage en ligne : menacer la victime en publiant des images ou des informations sensibles contre payment d\'une somme d\'argent ou pour obtenir des avantages non légitimes.',
              en: 'These crimes occur on social media platforms and messaging applications, including: online defamation and harassment: spreading false statements or offensive remarks with the intent to harm reputation or self-esteem. Invasion of private life: capturing, recording, or broadcasting personal images or statements without the consent of their owners. Online blackmail: threatening the victim by publishing images or sensitive information in exchange for money or other illegitimate gains.'
            }
          }
        ]
      },
      {
        id: 'pcl-6',
        title: { ar: 'قانون الإجراءات الجنائية', fr: 'Procédure Pénale', en: 'Procedural Criminal Law' },
         videoUrl: 'https://www.youtube.com/watch?v=0PM3Q7Zk7G4&list=PLlAQ3O-496DiuBzt0qWPm2rfW2vLtU_yc',
        description: { ar: 'خطوات وإجراءات العدالة الجنائية.', fr: 'Étapes de la justice pénale.', en: 'Steps and procedures of criminal justice.' },
        definitions: [
          {
            id: '1',
            title: {
              ar: 'مرحلة البحث والتحري (الاستدلال)',
              fr: '   Phase d\'enquête et de recherche (investigation)',
              en: ' Investigation and Inquiry Phase '
            },
            description: {
              ar: 'البلاغ أو الشكوى: تبدأ الإجراءات بوقوع جريمة، ثم تلقي بلاغ من الضحية أو اكتشافها من قبل الشرطة.جمع الأدلة: يقوم مأمورو الضبط القضائي (الشرطة) بجمع الأدلة، والتحفظ على مسرح الجريمة، وسماع أقوال الشهود والمشتبه بهم.',
              fr: ' Le signalement ou la plainte : la procédure commence par la commission d\'un crime, suivie de la réception d\'un signalement de la victime ou de sa découverte par la police. Collecte de preuves : les agents de police judiciaire recueillent des preuves, sécurisent la scène du crime et interrogent les témoins et les suspects.',
              en: 'Report or complaint: The procedure begins with the occurrence of a crime, followed by a report from the victim or its discovery by the police. Gathering evidence: Judicial officers (police) collect evidence, secure the crime scene, and take statements from witnesses and suspects.'
            }
          },
          {
            id: '2',
            title: {
              ar: 'مرحلة التحقيق الابتدائي',
              fr: 'Étape d\'enquête primaire',
              en: 'Primary investigation stage'
            },
            description: {
              ar: 'إحالة المحضر: تُحال نتائج أبحاث الشرطة إلى النيابة العامة (ممثل الحق العام).قرار النيابة: تقرر النيابة العامة إما حفظ الملف لعدم كفاية الأدلة أو غياب الجريمة، أو المتابعة المباشرة، أو إحالة القضية إلى قاضي التحقيق في الجرائم المعقدة أو الخطيرة.إجراءات قاضي التحقيق: يباشر القاضي التحقيق التفصيلي؛ عبر استجواب المتهم، وسماع الضحايا والشهود، وإجراء الخبرات (مثل: الطب الشرعي أو الأدلة الجنائية) وصولاً إلى "أمر الإحالة" للمحاكمة أو "أمر بعدم المتابعة".',
              fr: '   Transmission du procès-verbal : les résultats des recherches de la police sont transmis au ministère public (représentant de l\'intérêt public). Décision du ministère public : le ministère public décide soit d\'archiver le dossier pour insuffisance de preuves ou absence de crime, soit de poursuivre directement, soit de renvoyer l\'affaire à un juge d\'instruction pour les crimes complexes ou graves. Procédures du juge d\'instruction : le juge mène l\'enquête détaillée ; en interrogeant l\'accusé, en écoutant les victimes et les témoins, et en procédant à des expertises (comme la médecine légale ou les preuves criminelles) jusqu\'à l\'"ordonnance de renvoi" pour le procès ou l\'"ordonnance de non-lieu".',
              en: '  Referral of the report: The results of police investigations are referred to the public prosecutor (representative of the public interest). Prosecutor\'s decision: The public prosecutor decides either to dismiss the case due to insufficient evidence or absence of a crime, to proceed directly, or to refer the case to an investigating judge for complex or serious crimes. Investigating judge procedures: The judge conducts a detailed investigation; by interrogating the accused, hearing victims and witnesses, and conducting expert examinations (such as forensic medicine or criminal evidence) leading to an "order of referral" for trial or an "order of dismissal".'

            }
          },
          {
            id: '3',
            title: {
              ar: 'مرحلة المحاكمة (الفصل في القضية)',
              fr: 'Phase du procès (jugement de l\'affaire)',
              en: 'Trial Phase (Adjudication of the Case)'
            },
            description: {
              ar: 'الجلسات العلنية: تعقد المحكمة جلساتها بضمانات أساسية أهمها "علنية الجلسات" و"حق الدفاع" و"قرينة البراءة" (المتهم بريء حتى تثبت إدانته).المرافعات: تتضمن استجواب المتهم، وسماع الشهود والخبراء، ثم تترافع النيابة العامة (ملتمسة تطبيق القانون)، تليها مرافعات دفاع الطرف المدني ودفاع المتهم، وتُعطى الكلمة الأخيرة دائماً للمتهم.إصدار الحكم: تتداول المحكمة في القضية لتنطق بالحكم (بالبراءة أو الإدانة)، مع تحديد العقوبة والتعويضات المدنية إن وُجدت.',
              fr: ' Audiences publiques : le tribunal tient ses audiences avec des garanties fondamentales, notamment la "publicité des audiences", le "droit à la défense" et la "présomption d\'innocence" (l\'accusé est présumé innocent jusqu\'à preuve du contraire). Plaidoiries : elles comprennent l\'interrogatoire de l\'accusé, l\'audition des témoins et des experts, suivies des plaidoiries du ministère public (sollicitant l\'application de la loi), puis des plaidoiries de la partie civile et de la défense de l\'accusé, avec toujours le dernier mot pour l\'accusé. Prononcé du jugement : le tribunal délibère sur l\'affaire pour rendre son jugement (acquittement ou condamnation), en précisant la peine et les indemnités civiles le cas échéant.',
              en: 'Public hearings: The court holds its sessions with fundamental guarantees, the most important of which are "public hearings," "the right to defense," and "the presumption of innocence" (the accused is innocent until proven guilty). Pleadings: These include questioning the accused, hearing witnesses and experts, followed by the prosecution\'s arguments (requesting the application of the law), then the arguments of the civil party\'s defense and the accused\'s defense. The accused is always given the final word. Issuing the verdict: The court deliberates on the case to pronounce its verdict (acquittal or conviction), specifying the penalty and any civil damages.'
            }
          },
          {
            id: '4',
            title: {
              ar: ' مرحلة الطعن والتنفيذ',
              fr: 'Phase de l\'appel et de l\'exécution',
              en: 'Appeal and Execution Phase'
            },
            description: {
              ar: 'طرق الطعن: يحق للمحكوم عليه أو النيابة العامة الطعن في الحكم الصادر أمام درجات التقاضي الأعلى (كالاستئناف أو النقض) وفقاً للآجال القانونية.التنفيذ: يصبح الحكم نهائياً وباتاً عند استنفاد كافة طرق الطعن، لتباشر النيابة العامة إجراءات تنفيذ العقوبة (سواء كانت سالبة للحرية أو غرامة مالية).طرق الطعن: يحق للمحكوم عليه أو النيابة العامة الطعن في الحكم الصادر أمام درجات التقاضي الأعلى (كالاستئناف أو النقض) وفقاً للآجال القانونية.التنفيذ: يصبح الحكم نهائياً وباتاً عند استنفاد كافة طرق الطعن، لتباشر النيابة العامة إجراءات تنفيذ العقوبة (سواء كانت سالبة للحرية أو غرامة مالية).',
              fr: 'Recours : La personne condamnée ou le ministère public a le droit de former un recours contre le jugement rendu devant les juridictions supérieures (appel ou cassation) dans les délais légaux. Exécution : Le jugement devient définitif et exécutoire lorsque tous les recours ont été épuisés, et le ministère public engage alors les procédures d’exécution de la peine (emprisonnement ou amende).',
              en: ' Appeals: The convicted person or the Public Prosecution has the right to appeal the issued judgment before higher levels of litigation (such as appeal or cassation) in accordance with the legal deadlines. Enforcement: The judgment becomes final and binding when all appeals have been exhausted, and the Public Prosecution begins the procedures for enforcing the penalty (whether it is imprisonment or a financial fine).'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'family-law',
    title: {
      ar: 'قانون الأسرة',
      fr: 'Droit de la Famille',
      en: 'Family Law'
    },
    description: {
      ar: 'فحص المبادئ القانونية التي تحكم الزواج والطلاق والحضانة والعلاقات الأسرية.',
      fr: 'Examen des principes juridiques régissant le mariage, le divorce, la garde et les relations familiales.',
      en: 'Examination of legal principles governing marriage, divorce, custody, and family relationships.'
    },
    instructor: 'Prof. Kabich Latifa',
    image: 'https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'fl-1',
        title: { ar: 'الزواج والخطوبة', fr: 'Mariage/Fiançailles', en: 'Marriage/Engagement' },
        videoUrl: 'https://www.youtube.com/watch?v=U5Q8PR7dn3A',
        description: { ar: 'الشروط القانونية للزواج.', fr: 'Conditions légales du mariage.', en: 'Legal conditions for marriage.' },
        definitions: [
          {
            id: '1',
            title: {
              ar: 'أحكام الخطبة',
              fr: 'Règles des fiançailles',
              en: 'Engagement Rules'
            },
            description: {
              ar: 'تعريفها: هي تواعد رجل وامرأة على الزواج، وتتحقق بقراءة الفاتحة أو تبادل الهدايا أو أي عرف متعارف عليه.العدول (الفسخ): لكل من الطرفين حق التراجع عن الخطبة في أي وقت قبل إبرام العقد.التعويض: مجرد التراجع لا يوجب تعويضاً، إلا إذا اقترن بتصرف سبب ضرراً لأحد الطرفين.استرداد الهدايا: يمكن للخاطب أو المخطوبة استرداد الهدايا ما لم يكن التراجع عن الخطبة صادراً ممن قدمها.الصداق (المهر): إذا تم العدول، يحق للخاطب استرداد ما دفعه كصداق.',
              fr: 'Définition : C\'est une promesse de mariage entre un homme et une femme, réalisée par la lecture de la Fatiha, l\'échange de cadeaux ou toute coutume reconnue. Révocation (résiliation) : chaque partie a le droit de se rétracter de l\'engagement à tout moment avant la conclusion du contrat. Indemnisation : la simple rétractation n\'entraîne pas d\'indemnisation, sauf si elle est accompagnée d\'un acte causant un préjudice à l\'une des parties. Récupération des cadeaux : le fiancé ou la fiancée peut récupérer les cadeaux à moins que la rétractation ne soit faite par celui qui les a offerts. Dot (mahr) : en cas de révocation, le fiancé a le droit de récupérer ce qu\'il a payé comme dot.',
              en: 'Definition: It is a promise of marriage between a man and a woman, realized by reading the Fatiha, exchanging gifts, or any recognized custom. Revocation (resiliation): each party has the right to withdraw from the engagement at any time before the conclusion of the contract. Compensation: simple withdrawal does not entail compensation, unless it is accompanied by an act causing harm to one of the parties. Recovery of gifts: the fiancé or fiancée can recover the gifts unless the withdrawal is made by the one who provided them. Dowry (mahr): in case of revocation, the fiancé has the right to recover what he paid as dowry.'
            }
          },
          {
            id: '2',
            title: {
              ar: 'أحكام الزواج',
              fr: 'Règles du mariage',
              en: 'Marriage Rules'
            },
            description: {
              ar: 'ميثاق الزواج: هو ميثاق تراضٍ وترابط شرعي بين رجل وامرأة على وجه الدوام، غايته العفاف وتأسيس أسرة.شروط الأهلية: تكتمل أهلية الزواج ببلوغ 18 سنة شمسية للمخطوبين مع تمام قواهما العقلية.زواج القاصر: يمكن لقاضي الأسرة الإذن بزواج من هم دون 18 عاماً بمقرر معلل وموافقة النائب الشرعي.أركان العقد:الإيجاب والقبول.وجود الولي (عند الاقتضاء).الصداق (كل ما يمكن نحله مهراً).الإشهاد (عدلان).',
              fr: 'Contrat de mariage : Il s’agit d’un accord consensuel et juridiquement contraignant entre un homme et une femme, destiné à être permanent, dans le but de préserver la chasteté et de fonder une famille. Conditions d’éligibilité : La capacité juridique de se marier est acquise à l’âge de 18 ans pour les deux parties, à condition qu’elles soient saines d’esprit. Mariage des mineurs : Un juge aux affaires familiales peut autoriser le mariage des personnes de moins de 18 ans par une décision motivée et avec le consentement de leur tuteur légal. Éléments du contrat : Offre et acceptation. Présence d’un tuteur (le cas échéant). Dot (tout ce qui peut être offert en dot). Témoins (deux témoins).',
              en: ' Marriage contract: It is a consensual and legally binding agreement between a man and a woman, intended to be permanent, with the aim of chastity and establishing a family. Eligibility requirements: The legal capacity for marriage is reached upon reaching 18 years of age for both parties, provided they are of sound mind. Marriage of minors: A family court judge may authorize the marriage of those under 18 years of age with a reasoned decision and the consent of their legal guardian. Elements of the contract: Offer and acceptance. Presence of a guardian (if required). Dowry (anything that can be given as a dowry). Witnesses (two witnesses).'
            }
          }
        ]
      },
      {
        id: 'fl-2',
        title: { ar: 'الطلاق والانفصال', fr: 'Divorce/Séparation', en: 'Divorce/Separation' },
         videoUrl: 'https://www.youtube.com/watch?v=HF632I1vYsw',
        description: { ar: 'إجراءات إنهاء الزواج.', fr: 'Procédures de dissolution.', en: 'Procedures for marriage dissolution.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: ' أنواع الطلاق الأساسية',
      fr: 'Types de divorce',
      en: 'Types of Divorce'
    },
    description: {
      ar: 'الطلاق الاتفاقي: يتقدم الزوجان بطلب مشترك للمحكمة لإنهاء العلاقة الزوجية بالتراضي. يتميز بسرعة الإجراءات وتقديم اتفاق مكتوب يحدد مصير النفقة، والأبناء، والمستحقات.طلاق الشقاق: يحق لأحد الزوجين (الزوج أو الزوجة) طلب الطلاق بسبب استحالة استمرار العشرة نتيجة نزاعات أو أضرار. يتم عبر المحكمة التي تخصص جلسات للصلح، وفي حال فشله يتم الطلاق وتحديد الحقوق.',
      fr: ' Divorce par consentement mutuel : les époux présentent une demande conjointe au tribunal pour mettre fin à leur relation matrimoniale d\'un commun accord. Il se caractérise par la rapidité de la procédure et la présentation d\'un accord écrit qui précise le sort de la pension alimentaire, des enfants et des biens. Divorce pour discorde : l\'un des époux (le mari ou la femme) a le droit de demander le divorce en raison de l\'impossibilité de continuer à vivre ensemble en raison de conflits ou de préjudices. Il se fait par le biais du tribunal qui organise des séances de conciliation, et en cas d\'échec, le divorce est prononcé et les droits sont déterminés.',
      en: 'Divorce by mutual consent: the spouses submit a joint request to the court to end their marital relationship by mutual agreement. It is characterized by the speed of the procedure and the presentation of a written agreement that specifies the fate of alimony, children, and assets. Divorce for discord: one of the spouses (the husband or wife) has the right to request a divorce due to the impossibility of continuing to live together due to conflicts or harm. It is done through the court that organizes conciliation sessions, and in case of failure, divorce is pronounced and rights are determined.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'إجراءات رفع الدعوى',
      fr: 'Procédures de dépôt de plainte',
      en: 'Procedures for Filing a Complaint'
    },
    description: {
      ar: 'يتم تقديم طلب الطلاق في المحكمة الابتدائية (قسم قضاء الأسرة) التابعة لدائرة نفوذها بيت الزوجية أو موطن الزوجة.جلسات الصلح: تُعد جلسة الصلح إلزامية في القانون، حيث تحاول المحكمة التوفيق بين الزوجين. في طلاق الشقاق، إذا لم ينجح الصلح، تستمر المحكمة في الإجراءات لإنهاء الزواج.',
      fr: 'La demande de divorce est déposée auprès du tribunal de première instance (section de la justice familiale) relevant de la juridiction du domicile conjugal ou du domicile de l\'épouse. Séances de conciliation : une séance de conciliation est obligatoire par la loi, où le tribunal tente de réconcilier les époux. En cas de divorce pour discorde, si la conciliation échoue, le tribunal poursuit les procédures pour mettre fin au mariage.',
      en: 'The divorce petition is filed in the primary court (family justice section) under the jurisdiction of the marital home or the wife\'s residence. Conciliation sessions: a conciliation session is mandatory by law, where the court tries to reconcile the spouses. In case of divorce for discord, if conciliation fails, the court continues with procedures to end the marriage.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'حقوق الزوجة والأبناء',
      fr: 'Droits de la épouse et des enfants',
      en: 'Rights of the Wife and Children'
    },
    description: {
      ar: 'المستحقات المالية: تشمل:الصداق: المهر المؤجل المُحدد في عقد الزواج.النفقة (العدة): نفقة فترة العدة (تُقدر حسب مستوى الزوج المادي).المتعة: تعويض يُدفع للزوجة المطلقة تعسفياً (في غير الطلاق الاتفاقي أو طلاق الشقاق بطلبها).الحضانة والنفقة على الأطفال:تُعطى الحضانة للأم ثم للأب.يتم تحديد نفقة شهرية للأطفال (تشمل مصاريف السكن، المأكل، الملابس، والتعليم)، وتُحدد بناءً على دخل الأب.',
      fr: 'Les droits financiers: incluent: Le dowry: le mahr différé spécifié dans le contrat de mariage. La pension alimentaire (la période d\'attente): pension pendant la période d\'attente (est évaluée selon le niveau économique du mari). Le dommage-intérêt: compensation versée à la femme divorcée de manière arbitraire (hors divorce par consentement mutuel ou divorce pour discorde sur sa demande). La garde et la pension alimentaire pour les enfants: la garde est accordée à la mère puis à l\'père. Une pension mensuelle est déterminée pour les enfants (incluant les frais de logement, nourriture, vêtements, et éducation), et est fixée selon le revenu de l\'père.',
      en: 'Financial rights: include: The dowry: the deferred mahr specified in the marriage contract. Alimony (the waiting period): alimony during the waiting period (is evaluated according to the economic level of the husband). Compensation: compensation paid to the divorced wife arbitrarily (except in cases of mutual consent divorce or divorce for discord initiated by her). Custody and alimony for children: custody is granted to the mother then to the father. A monthly alimony is determined for the children (including housing, food, clothing, and education expenses), and is set according to the father\'s income.'
    }
  },
  {
    id: '4',
    title: {
      ar: 'الإجراءات الإدارية',
      fr: 'Procédures administratives',
      en: 'Administrative Procedures'
    },
    description: {
      ar: 'بمجرد صدور الحكم النهائي بالطلاق، يُرسل ملف القضية إلى ضابط الحالة المدنية المختص لتسجيل الطلاق في وثائق الزوجين الرسمية وتغيير الحالة العائلية.',
      fr: 'Une fois le jugement de divorce rendu, le dossier est envoyé à l\'agent de l\'état civil compétent pour enregistrer le divorce dans les documents officiels des conjoints et modifier leur statut familial.',
      en: 'Once the divorce judgment is rendered, the case file is sent to the competent civil status officer to register the divorce in the official documents of the spouses and change their family status.'
    }
  }
]
      },
      {
        id: 'fl-3',
        title: { ar: 'الحضانة والوصاية', fr: 'Garde/Tutelle', en: 'Custody/Guardianship' },
         videoUrl: 'https://www.youtube.com/watch?v=20kNm1herlo ',
        description: { ar: 'حقوق وواجبات رعاية الأطفال.', fr: 'Droits et devoirs envers les enfants.', en: 'Rights and duties of child care.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: ' الحضانة: مفهومها، ترتيبها، وشروطها',
      fr: ' Garde : son concept, son arrangement et ses conditions',
      en: 'Custody: Its concept, arrangement, and conditions'
    },
    description: {
      ar: 'المفهوم (المادة 163): حفظ الولد مما قد يضره، والقيام بتربيته ورعاية مصالحه في صحته، خلقه، وتمدرسه.الترتيب القانوني (المادة 171): تُمنح الحضانة للأم أولاً، ثم للأب، ثم للجدة لأم. إذا تعذر ذلك، فللقاضي إسنادها لأقرب قريب مؤهل.شروط الحاضن (المادة 173):الرشد القانوني.الاستقامة والأمانة الأخلاقية.القدرة على تربية المحضون وحمايته صحياً ونفسياً.توفير مسكن ملائم (وهو التزام مالي منفصل على الأب).',
      fr: 'Le concept (article 163) : protéger l\'enfant de tout ce qui pourrait lui nuire, s\'occuper de son éducation et de sa prise en charge dans sa santé, son éducation et son éducation. L\'organisation juridique (article 171) : la garde est accordée à la mère en premier lieu, puis à l\'père, puis à la grand-mère maternelle. Si cela est impossible, le juge peut confier la garde à un proche parent qualifié. Conditions pour être titulaire de la garde (article 173) : compétence juridique. Droiture et intégrité morale. Capacité à élever les enfants et à les protéger physiquement et psychologiquement. Fournir un logement adéquat (c\'est un engagement financier distinct pour l\'père).',
      en: ' The concept (Article 163): Protecting the child from anything that may harm him, taking care of his upbringing and caring for his interests in health, education, and schooling. Legal arrangement (Article 171): Custody is granted to the mother first, then to the father, then to the maternal grandmother. If that is not possible, the judge can assign it to a qualified close relative. Conditions for the custodian (Article 173): Legal competence. Integrity and moral honesty. Ability to raise the child and protect him physically and psychologically. Providing suitable housing (which is a separate financial obligation on the father).'
    }
  },
  {
    id: '2',
    title: {
      ar: ' سقوط الحضانة والاستثناءات (المادة 175)',
      fr: 'Chute de la garde et exceptions (article 175)',
      en: 'Loss of Custody and Exceptions (Article 175)'
    },
    description: {
      ar: 'لقاعدة العامة: يسقط حق الأم في الحضانة إذا تزوجت.الاستثناءات (تستمر الحضانة رغم الزواج):إذا كان عمر المحضون يعادل أو يقل عن 7 سنوات، أو إذا كان الفراق يسبب له ضرراً.إذا كان الطفل مصاباً بمرض أو إعاقة تجعل حضانته صعبة على غير الأم.إذا كان الزوج الجديد قريباً محرماً للطفل أو نائبه الشرعي.اختيار المحضون: إذا بلغ الطفل سن 15 سنة، يحق له اختيار العيش مع الأب أو الأم.',
      fr: ' La règle générale : le droit de garde de la mère est perdu si elle se marie. Exceptions (la garde continue malgré le mariage) : Si l\'âge de l\'enfant gardé est égal ou inférieur à 7 ans, ou si la séparation lui cause un préjudice. Si l\'enfant souffre d\'une maladie ou d\'un handicap qui rend sa garde difficile pour une personne autre que la mère. Si le nouveau mari est un parent qui est mahram de l\'enfant ou son représentant légal. Choix de l\'enfant en garde : Si l\'enfant atteint l\'âge de 15 ans, il a le droit de choisir de vivre avec son père ou sa mère.',
      en: ' The general rule: The mother’s right to custody is forfeited if she marries. Exceptions (custody continues despite marriage): If the child in custody is equal to or less than 7 years old, or if the separation causes harm to him. If the child suffers from an illness or disability that makes his custody difficult for someone other than the mother. If the new husband is a relative who is a mahram for the child or his legal representative. Choice of the child in custody: If the child reaches the age of 15 years, he has the right to choose to live with the father or mother.'
    }
  },
  {
    id: '3',
    title: {
      ar: ' الوصاية والنيابة الشرعية (الولاية)',
      fr: 'Tutelle et représentation légale (tutelle)',
      en: ' Guardianship and Legal Representation (Guardianship)'
    },
    description: {
      ar: 'يميز القانون بين الرعاية الجسدية (الحضانة) والتمثيل القانوني (الوصاية/النيابة).الأب هو الولي الشرعي: يظل الأب هو النائب القانوني الأصلي عن أولاده وإدارة أموالهم، حتى لو كانت الحضانة بيد الأم.انتقال النيابة الشرعية: تنتقل الولاية للأم في حال وفاة الأب، أو فقدانه الأهلية، أو بقرار قضائي عند ثبوت تقصيره أو غيابه.الواجبات المالية: يلتزم الأب بالنفقة الكاملة (أكل، ملبس، تطبيب، تعليم) وتوفير السكن المستقل للمحضون طيلة فترة الحضانة',
      fr: 'Le droit distingue la garde physique (la garde) de la représentation légale (la tutelle/la curatelle). Le père est le tuteur légal : le père reste le représentant juridique original de ses enfants et gère leurs biens, même si la garde est confiée à la mère. La transmission de la curatelle : la tutelle passe à la mère en cas de décès du père, ou de perte de sa capacité, ou par décision judiciaire lorsqu’il est constaté qu’il a négligé ses obligations ou qu’il est absent. Les obligations financières : le père est tenu d’assurer l’entretien complet (nourriture, vêtements, soins médicaux, éducation) et de fournir un logement indépendant pour les enfants en garde pendant toute la période de garde.',
      en: 'The law distinguishes between physical care (custody) and legal representation (guardianship/tutelage). The father is the legal guardian: The father remains the original legal representative of his children and manages their assets, even if custody is given to the mother. Transfer of legal representation: Guardianship transfers to the mother in case of the father’s death, or loss of his capacity, or by court decision when it is established that he has neglected his duties or is absent. Financial obligations: The father is responsible for providing full maintenance (food, clothing, medical care, education) and ensuring independent housing for the children in custody throughout the custody period.'
    }
  },
 
]
      },
      {
        id: 'fl-4',
        title: { ar: 'الميراث والخلافة', fr: 'Héritage/Succession', en: 'Inheritance/Succession' },
         videoUrl: 'https://www.youtube.com/watch?v=8jvEtl3MVZQ',
        description: { ar: 'توزيع التركات.', fr: 'Répartition des successions.', en: 'Distribution of estates.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: ' الإجراءات القانونية لتوزيع التركة',
      fr: 'Procédures légales pour la répartition des successions',
      en: 'Legal Procedures for Distribution of Estates'
    },
    description: {
      ar: 'إثبات الوفاة والإرث: يتم استخراج رسم الإراثة من طرف العدول أو المحكمة لتحديد هوية الورثة الشرعيين.تصفية التركة: يتم حصر ممتلكات المتوفى، خصم مصاريف التجهيز والدفن، سداد الديون، وتنفيذ الوصايا الصحيحة (التي لا تتجاوز ثلث التركة).القسمة والتوزيع: توزع باقي التركة بين المستحقين. وفي حال امتناع أو رفض أحد الورثة، يمكن اللجوء إلى القضاء لرفع دعوى قسمة إجبارية',
      fr: 'Preuve du décès et de l\'héritage : un certificat d\'héritage est émis par les notaires ou la cour pour déterminer l\'identité des héritiers légaux. Liquidation de l\'estat : les biens du défunt sont recensés, les frais de préparation et d\'enterrement sont déduits, les dettes sont remboursées, et les testaments valables sont exécutés (qui ne dépassent pas un tiers de l\'estat). Division et répartition : l\'estat restant est réparti entre les bénéficiaires. En cas de refus ou d\'opposition d\'un des héritiers, il est possible de se tourner vers la justice pour intenter une action de partition obligatoire.',
      en: 'Proof of death and inheritance: A certificate of inheritance is issued by notaries or the court to determine the identity of the legal heirs. Liquidation of the estate: The assets of the deceased are inventoried, preparation and burial expenses are deducted, debts are paid, and valid wills are executed (which do not exceed one-third of the estate). Division and distribution: The remaining estate is distributed among the beneficiaries. In case of refusal or rejection by one of the heirs, it is possible to turn to the courts to file a compulsory partition lawsuit.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' القواعد الشرعية والقانونية للتوزيع',
      fr: 'Règles religieuses et légales pour la répartition',
      en: 'Religious and Legal Rules for Distribution'
    },
    description: {
      ar: 'الورثة الأساسيون: الزوج/الزوجة، الأصول (الأبوان)، والفروع (الأبناء والبنات).الوصية الواجبة: في حالة وفاة الابن أو البنت قبل أبيهما/أمهما، يوجب القانون تخصيص جزء لأحفادهما في حدود الثلث تحت مسمى "الوصية الواجبة".قواعد الحجب والتعصيب: تختلف الأنصبة بين النصف، الربع، الثمن، الثلث، والثلثين بناءً على درجة القرابة ووجود أو غياب الفروع والأصول',
      fr: ' Héritiers principaux : Conjoint, ascendants (parents) et descendants (fils et filles). Legs obligatoire : En cas de décès d\'un fils ou d\'une fille avant leur père/mère, la loi exige de réserver une part à leurs petits-enfants dans la limite d\'un tiers sous le nom de "legs obligatoire". Règles de blocage et de substitution : les parts varient entre la moitié, le quart, le huitième, le tiers et les deux tiers en fonction du degré de parenté et de la présence ou de l\'absence de descendants et d\'ascendants.',
      en: 'Primary heirs: Spouse, ascendants (parents), and descendants (sons and daughters). Compulsory bequest: In the case of the death of a son or daughter before their father/mother, the law requires allocating a portion to their grandchildren within the limits of one-third under the name "compulsory bequest". Rules of blocking and substitution: The shares differ between half, quarter, eighth, third, and two-thirds based on the degree of kinship and the presence or absence of descendants and ascendants.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'الوصية الواجبة',
      fr: 'Testament obligatoire',
      en: 'Obligatory will'
    },
    description: {
      ar: 'يضمن القانون للأحفاد (الذين توفي والدهم أو والدتهم قبل أو مع جدهم) نصيباً يعادل حصة والدهم المتوفى في حدود ثلث التركة',
      fr: 'Le droit garantit aux petits-enfants (qui perdent leurs grands-parents avant ou avec leurs parents) un droit équivalent à la part de leurs parents décédés dans la limite d\'un tiers de l\'estat.',
      en: 'The law ensures that grandchildren (who lose their grandparents before or with their parents) have a right equal to the share of their deceased parents within the limit of one-third of the estate.'
    }
  },
  {
    id: '4',
    title: {
      ar: ' تسوية الخلافات والمنازعات',
      fr: 'Résolution des litiges et conflits',
      en: 'Settlement of Disputes and Conflicts'
    },
    description: {
      ar: 'في حال حدوث خلاف (كالاستيلاء على العقارات أو التهرب من القسمة)، يمكن للورثة المتضررين اللجوء إلى مسطرة قسمة التركة بالمحكمة. يُعين قاضٍ مختص وخبير عقاري لتقييم الممتلكات وتوزيعها حصصاً عادلة، أو الأمر ببيع العقار في المزاد العلني وتوزيع ثمنه على الورثة حسب نصيب كل منهم.',
      fr: ' En cas de litige (tel qu\’une saisie immobilière ou une fraude au partage), les héritiers concernés peuvent recourir à la procédure judiciaire de partage successoral. Un juge compétent et un expert immobilier sont désignés pour évaluer le bien et le répartir en parts équitables, ou ord-onner la vente du bien aux enchères publiques et répartir son prix entre les héritiers en fonction de la part de chacun d\'eux.',
      en: ' In the event of a dispute (such as seizure of real estate or evasion of division), the affected heirs can resort to the court\’s estate division procedure. A competent judge and real estate expert are appointed to evaluate the property and distribute it in fair shares, or order the sale of the property at public auction and distribute its price to the heirs according to the share of each of them.'
    }
  }
]
      },
      {
        id: 'fl-5',
        title: { ar: 'حقوق الملكية الزوجية', fr: 'Droits Patrimoniaux', en: 'Marital Property Rights' },
         videoUrl: 'https://www.youtube.com/watch?v=KTE2d6yPrv8',
        description: { ar: 'إدارة الأصول بين الزوجين.', fr: 'Gestion des actifs conjugaux.', en: 'Management of marital assets.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'استقلالية الذمة المالية',
      fr: 'Indépendance patrimoniale',
      en: 'Financial Independence'
    },
    description: {
      ar: ' لكل ذمة مالية مستقلة عن الأخرى، ولا يحق للزوج التصرف في ممتلكات زوجته الخاصة، والعكس صحيح.',
      fr: 'Chaque patrimoine est indépendant de l\'autre, et aucun des époux n\'a le droit de disposer des biens privés de l\'autre.',
      en: 'Each spouse has a separate financial estate, and neither has the right to dispose of the other\'s private property.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'تدبير الأموال المُكتسبة',
      fr: 'Gestion des biens acquis',
      en: 'Management of Acquired Assets'
    },
    description: {
      ar: ' تُتيح [المادة 49 من مدونة الأسرة] إمكانية إبرام عقد مستقل عن وثيقة الزواج يُحدد كيفية تدبير وتوزيع الأموال التي يكتسبها الزوجان أثناء فترة الزواج.',
      fr: ' L\'article 49 du Code de la famille permet la conclusion d\'un contrat indépendant du document de mariage qui spécifie comment gérer et distribuer les biens acquis par les époux pendant le mariage.',
      en: '[Article 49 of the Family Code] allows for the conclusion of a contract independent of the marriage document that specifies how to manage and distribute the assets acquired by the spouses during the marriage.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'غياب الاتفاق',
      fr: 'Absence d\'accord',
      en: 'Absence of agreement'
    },
    description: {
      ar: 'في حال عدم وجود هذا العقد المستقل، يُعمل بالقواعد العامة حيث يثبت لكل واحد منهما حقه في أمواله، مع إمكانية إثبات الشراكة أو المساهمة في تكوين ممتلكات الأسرة عبر وسائل الإثبات الشرعية (الشهود، الوثائق، إلخ).',
      fr: 'En l\'absence de ce contrat indépendant, les règles générales s\'appliquent où chacun d\'eux doit prouver son droit sur ses biens, avec la possibilité de prouver la contribution ou la participation à la constitution des biens familiaux par des moyens de preuve légaux (témoins, documents, etc.).',
      en: 'In the absence of this independent contract, general rules apply where each must prove their right to their assets, with the possibility of proving contribution or participation in the formation of family assets through legal means of evidence (witnesses, documents, etc.).'
    }
  },
  {
    id: '4',
    title: {
      ar: 'المهر',
      fr: 'dot',
      en: 'Dowry'
    },
    description: {
      ar: 'الصداق (المهر) هو حق مالي للزوجة، ويُعتبر جزءاً من حقوقها الزوجية. في حالة الطلاق، يحق للزوجة استرداد المهر إذا كان مؤجلاً، أو الحصول على قيمته إذا كان مؤدياً.',
      fr: 'La dot est un droit financier de la femme mariée, considérée comme faisant partie de ses droits conjugaux. En cas de divorce, la femme a le droit de récupérer la dot si elle était différée, ou d\'obtenir sa valeur si elle était payable.',
      en: 'The dowry (mahr) is a financial right of the wife, considered part of her marital rights. In case of divorce, the wife has the right to recover the dowry if it was deferred, or to receive its value if it was payable.'
    }
  }
]
      },
      {
        id: 'fl-6',
        title: { ar: 'حماية الطفل', fr: 'Protection de l\'Enfant', en: 'Child Protection' },
         videoUrl: '',
        description: { ar: 'الأطر القانونية لحماية القصر.', fr: 'Cadre légal de protection des mineurs.', en: 'Legal frameworks for minor protection.' },
    definitions: [
  {
    id: '1',
    title: {
      ar: 'الحماية المدنية والأسرية',
      fr: 'Protection civile et familiale',
      en: 'Civil and Family Protection'
    },
    description: {
      ar: 'الحضانة والرعاية: تهدف التشريعات إلى تغليب مصلحة الطفل الفضلى في حالات الطلاق أو النزاع الأسري، حيث تنتقل الحضانة للأم ثم الأب وفق ترتيب دقيق، مع اشتراط توفير سكن مستقل ولائق للمحضون.الولاية والقوامة: تُناط الولاية القانونية والشرعية على الطفل لأبويه (الأب ثم الأم)، وتفرض القوانين قيوداً صارمة لحماية أموال القاصر من سوء التدبير أو الاختلاس، وتوجب موافقة القاضي على أي تصرفات عقارية أو مالية تمس أموال القمّر.زواج القاصر: منعت القوانين تزواج من هم دون السن القانوني (18 عاماً) إلا في حالات استثنائية يقررها "قاضي الأسرة" بموجب مقرر معلل يثبت المصلحة، وبناءً على بحث اجتماعي وخبرة طبية.',
      fr: ' Garde et soins : La législation vise à donner la priorité à l\'intérêt supérieur de l\'enfant en cas de divorce ou de conflit familial, la garde étant transférée à la mère puis au père selon des modalités précises, avec l\'obligation de fournir un logement indépendant et adéquat à l\'enfant. toute opération immobilière ou financière affectant les fonds de l\’enfant. Mariage d’une personne mineure : interdit. Les lois autorisent le mariage aux personnes n’ayant pas atteint l’âge légal (18 ans), sauf cas exceptionnels décidés par le « juge aux affaires familiales » selon une décision motivée prouvant l\'intérêt et fondée sur des recherches sociales et l\'expérience médicale.',
      en: ' Custody and care: Legislation aims to give priority to the best interest of the child in cases of divorce or family conflict, as custody is transferred to the mother and then the father according to a precise arrangement, with the requirement of providing independent and adequate housing for the child.Guardianship and Guardianship: Legal and legitimate guardianship over the child is entrusted to his parents (the father and then the mother), and laws impose strict restrictions to protect the minor’s funds from mismanagement or embezzlement, and require the judge’s approval for any real estate or financial transactions that affect the child’s funds.Marriage of a minor: prohibited. The laws allow marriage to those under the legal age (18 years) except in exceptional cases decided by the “family judge” according to a reasoned decision proving the interest, and based on social research and medical experience.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'الحماية الجنائية والقضائية',
      fr: 'Protection pénale et judiciaire',
      en: 'Criminal and Judicial Protection'
    },
    description: {
      ar: 'المسؤولية الجنائية: يحدد القانون السن الجنائي للرشد في 18 عاماً، ويعفي الأطفال دون سن 12 عاماً من المسؤولية الجنائية لانعدام التمييز لديهم، بينما يُعتبر القاصرون بين 12 و18 عاماً مسؤولين بمسؤولية ناقصة ويخضعون لإجراءات تأديبية وإعادة تأهيل بدل العقوبات السالبة للحرية.التدابير الحمائية: تتدخل النيابة العامة بشكل فوري لتوفير تدابير الحماية المؤقتة للطفل في حالات الخلاف الأسري أو عند تعرضه لسوء المعاملة أو الإهمال، ولها صلاحية إيداعه في مؤسسات الرعاية الاجتماعية',
      fr: 'Responsabilité pénale : la loi fixe l’âge de la majorité pénale à 18 ans, et exonère les enfants de moins de 12 ans de la responsabilité pénale en raison de l’absence de discernement, tandis que les mineurs âgés de 12 à 18 ans sont considérés comme ayant une responsabilité atténuée et sont soumis à des mesures disciplinaires et de réhabilitation au lieu de sanctions privatives de liberté. Mesures protectrices : le ministère public intervient immédiatement pour fournir des mesures de protection temporaires à l’enfant en cas de conflit familial ou lorsqu’il est victime de mauvais traitements ou de négligence, et il a le pouvoir de le placer dans des institutions de protection sociale.',
      en: 'Criminal Responsibility: The law sets the age of criminal majority at 18 years, and exempts children under 12 years from criminal responsibility due to lack of discernment, while minors aged 12 to 18 are considered to have attenuated responsibility and are subject to disciplinary measures and rehabilitation instead of punitive measures depriving them of liberty. Protective Measures: The public prosecution intervenes immediately to provide temporary protection measures for the child in cases of family conflict or when they are victims of mistreatment or neglect, and has the authority to place them in social care institutions.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'المصادر والتوثيق الرسمي',
      fr: 'Sources et documentation officielle',
      en: 'Sources and Official Documentation'
    },
    description: {
      ar: 'يمكنك الاطلاع على تفاصيل القوانين والإجراءات المعتمدة في المملكة المغربية من خلال مراجعة المنصات الرسمية والمراجع التالية:حقوق الطفل: الدليل الرسمي المتاح عبر وزارة التضامن والإدماج الاجتماعي والأُسْرَة.التدابير المؤسساتية: برامج إعادة الإدماج المتاحة عبر وزارة الشباب والثقافة والتواصل.النصوص التشريعية: النص الكامل للقانون المُنظم للأسرة عبر بوابة المحكمة الدستورية المغربية.',
      fr: 'Vous pouvez consulter le détail des lois et procédures adoptées au Royaume du Maroc en consultant les plateformes et références officielles suivantes : Droits de l’enfant : Le guide officiel disponible auprès du Ministère de la Solidarité, de l’Inclusion sociale et de la Famille. Mesures institutionnelles : Programmes de réintégration disponibles auprès du ministère de la Jeunesse, de la Culture et de la Communication. Textes législatifs : Le texte intégral de la loi réglementant la famille à travers le portail de la Cour Constitutionnelle marocaine.',
      en: 'You can view details of the laws and procedures adopted in the Kingdom of Morocco by reviewing the following official platforms and references: Children’s Rights: The official guide available through the Ministry of Solidarity, Social Inclusion and Family. Institutional measures: Reintegration programs available through the Ministry of Youth, Culture and Communication. Legislative texts: The full text of the law regulating the family through the Moroccan Constitutional Court portal.'
    }
  },
  
]
      }
    ]
  },
  {
    id: 'administrative-activity',
    title: {
      ar: 'النشاط الإداري',
      fr: 'Activité Administrative',
      en: 'Administrative Activity'
    },
    description: {
      ar: 'دراسة القانون الإداري، والوكالات الحكومية، والإجراءات التنظيمية.',
      fr: 'Étude du droit administratif, des agences gouvernementales et des procédures réglementaires.',
      en: 'Study of administrative law, government agencies, and regulatory procedures.'
    },
    instructor: 'Dr. Haydara Abd Karim',
    image: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'aa-1',
        title: { ar: 'التنظيم الإداري', fr: 'Organisation Administrative', en: 'Administrative Organization' },
        videoUrl: 'https://www.youtube.com/watch?v=RhrHpqHVgs0&list=PLBSk50XnsHDlWyFtZsS-D3FaYcbzRu5X9',
        description: { ar: 'هياكل الإدارة العامة.', fr: 'Structures de l\'administration publique.', en: 'Structures of public administration.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'هياكل التنظيم الإداري (الجانب الهيكلي)',
      fr: 'Structures de l\'organisation administrative (aspect structurel)',
      en: 'Structures of Administrative Organization (Structural Aspect)'
    },
    description: {
      ar: 'تُبنى هياكل الإدارة العامة على نظامين أساسيين لضمان تغطية وتسيير الشأن العام:الإدارة المركزية: تشمل الأجهزة الموجودة في العاصمة وتمثل السلطة التنفيذية، مثل: الوزارات، الإدارات المركزية، والمديريات العامة. وتتميز بـ التركيز الإداري حيث تتركز فيها سلطة اتخاذ القرار.الإدارة اللامركزية: تتمثل في نقل جزء من سلطة اتخاذ القرار إلى هيئات ومنظمات إدارية محلية أو مرفقية تتمتع بالشخصية الاعتبارية. وتشمل:الجماعات الترابية: (الجهات، العمالات/الأقاليم، والجماعات).المؤسسات العمومية: (الهيئات المكلفة بتسيير مرافق عامة متخصصة).',
      fr: ' Les structures de l\'administration publique sont construites sur deux systèmes de base pour assurer la couverture et la gestion des affaires publiques : Administration centralisée : comprend les organes situés dans la capitale et représente l\'autorité exécutive, tels que les ministères, les administrations centrales et les directions générales. Elle se caractérise par une concentration administrative où le pouvoir de décision est concentré. Administration décentralisée : consiste à transférer une partie du pouvoir de décision à des organes administratifs locaux ou institutionnels dotés de la personnalité juridique. Elle comprend : Communautés territoriales : (régions, provinces/préfectures et municipalités). Institutions publiques : (organismes chargés de gérer des installations publiques spécialisées).',
      en: 'The structures of public administration are built on two basic systems to ensure coverage and management of public affairs:Centralized Administration: Includes the bodies located in the capital and represents the executive authority, such as ministries, central administrations, and general directorates. It is characterized by administrative concentration where decision-making authority is concentrated. Decentralized Administration: Involves transferring part of the decision-making authority to local or institutional administrative bodies with legal personality. It includes: Territorial communities: (regions, provinces/prefectures, and municipalities). Public institutions: (bodies responsible for managing specialized public facilities).'
    }
  },
  {
    id: '2',
    title: {
      ar: ' أساليب النشاط الإداري (الجانب الوظيفي)',
      fr: 'Méthodes d\'activité administrative (aspect fonctionnel)',
      en: 'Methods of Administrative Activity (Functional Aspect)'
    },
    description: {
      ar: 'تتدخل السلطات العمومية لتنظيم المجتمع وإشباع الحاجات العامة عبر أسلوبين رئيسيين:أسلوب المرفق العام: تدخل إيجابي يهدف إلى خلق مؤسسات ومشروعات عامة تتولى الدولة أو إحدى هيئاتها إدارتها (مثل قطاعات التعليم، الصحة، والنقل) لتقديم خدمات أساسية للمواطنين.أسلوب الضبط الإداري (الشرطة الإدارية): نشاط سلبي أو وقائي يهدف إلى المحافظة على النظام العام بعناصره الأساسية (الأمن العام، الصحة العامة، والسكينة العامة) من خلال فرض قيود وضوابط على أنشطة الأفراد.',
      fr: 'Les pouvoirs publics interviennent pour organiser la société et satisfaire les besoins publics à travers deux méthodes principales : La méthode d\'utilité publique : intervention positive qui vise à créer des institutions publiques et des projets que l\'État ou l\'un de ses organismes gérera (comme les secteurs de l\'éducation, de la santé et des transports) pour fournir des services de base aux citoyens. La méthode de contrôle administratif (police administrative) : une activité négative ou préventive qui vise à préserver l\'ordre public avec ses éléments de base (sécurité publique, santé publique et tranquillité publique) en imposant des restrictions et des contrôles sur les activités des individus.',
      en: 'Public authorities intervene to organize society and satisfy public needs through two main methods: The public utility method: positive intervention that aims to create public institutions and projects that the state or one of its bodies will manage (such as the education, health, and transportation sectors) to provide basic services to citizens. The administrative control method (administrative police): a negative or preventive activity that aims to preserve public order with its basic elements (public security, public health, and public tranquility) by imposing restrictions and controls on the activities of individuals.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'المراجع الرسمية المعتمدة',
      fr: 'Références officielles approuvées',
      en: 'Approved Official References'
    },
    description: {
      ar: 'دليل التنظيم الإداري: يمكن الاطلاع على الهيكلة الحكومية وتنزيل الاستراتيجيات العمومية عبر بوابة وزارة الانتقال الرقمي وإصلاح الإدارة.المفاهيم الأكاديمية: للمزيد حول التطور التاريخي للإدارة وتوزيع الصلاحيات، راجع بوابة القانون المغربي.',
      fr: ' Guide de l\'organisation administrative : Vous pouvez consulter la structure gouvernementale et télécharger les stratégies publiques via le portail du Ministère de la Transition Numérique et de la Réforme Administrative. Concepts académiques : Pour en savoir plus sur l\'évolution historique de l\'administration et la répartition des pouvoirs, consultez le portail du droit marocain.',
      en: ' Administrative Organization Guide: You can view the government structure and download public strategies through the portal of the Ministry of Digital Transition and Administrative Reform. Academic Concepts: For more information about the historical evolution of administration and the distribution of powers, consult the Moroccan law portal.'
    }
  },
  
]
      },
      {
        id: 'aa-2',
        title: { ar: 'الأعمال الإدارية', fr: 'Actes Administratifs', en: 'Administrative Acts' },
         videoUrl: 'https://www.youtube.com/watch?v=z36_2eKKyZw',
        description: { ar: 'القرارات الصادرة عن الإدارة.', fr: 'Décisions prises par l\'administration.', en: 'Decisions made by administration.' },
         definitions: [
  {
    id: '1',
    title: {
      ar: 'أركان القرار الإداري',
      fr: 'Éléments d\'un acte administratif',
      en: 'Elements of an Administrative Act'
    },
    description: {
      ar: 'لكي يكون القرار الإداري صحيحاً ومشروعاً، يجب أن يستوفي خمسة أركان رئيسية:الاختصاص: أن يصدر عن جهة أو سلطة إدارية تملك قانوناً صلاحية اتخاذه.الشكل والإجراءات: احترام الأشكال القانونية المطلوبة لإصدار القرار (كالإجراءات الشكلية والعلنية).المحل: الأثر القانوني المترتب على القرار (مثل تعيين موظف أو سحب رخصة).السبب: الحالة القانونية أو الواقعية التي تبرر وتدفع الإدارة لإصدار قرارها.الغاية: الهدف الأساسي من القرار، والذي يجب أن يكون دائماً تحقيق المصلحة العامة.',
      fr: 'Pour qu\'un acte administratif soit valide et légitime, il doit satisfaire à cinq éléments principaux : La compétence : il doit être émis par une autorité administrative habilitée par la loi. La forme et les formalités : respect des formes légales requises pour l\'émission de la décision (comme les formalités et la publicité). Le lieu : l\'effet juridique qui découle de la décision (comme la nomination d\'un fonctionnaire ou le retrait d\'une licence). La cause : la situation juridique ou factuelle qui justifie et pousse l\'administration à prendre sa décision. L\'objectif : l\'intention première de la décision, qui doit toujours viser à réaliser l\'intérêt général.',
      en: 'For an administrative act to be valid and legitimate, it must satisfy five main elements: Competence: it must be issued by an administrative authority authorized by law. Form and procedures: compliance with the legal forms required for issuing the decision (such as formalities and publicity). The location: the legal effect that follows from the decision (such as appointing a civil servant or revoking a license). The cause: the legal or factual situation that justifies and prompts the administration to take its decision. The purpose: the primary intention of the decision, which must always aim to achieve the public interest.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'أنواع القرارات الإدارية',
      fr: 'Types de décisions administratives',
      en: 'Types of Administrative Decisions'
    },
    description: {
      ar: 'تقسم القرارات الصادرة عن الإدارة حسب نطاق تطبيقها إلى نوعين رئيسيين:القرارات التنظيمية: قرارات تتضمن قواعد عامة ومجردة تطبق على فئة غير محددة من الأشخاص، مثل المراسيم واللوائح التنظيمية.القرارات الفردية: قرارات تطبق على شخص أو أشخاص معينين بالذات، مثل قرارات تعيين موظف، أو ترقيته، أو منح رخصة بناء لشخص محدد.',
      fr: 'Les décisions administratives sont divisées selon leur champ d\'application en deux types principaux : Les décisions réglementaires : Des décisions contenant des règles générales et abstraites s\'appliquant à une catégorie non déterminée de personnes, comme les décrets et les règlements. Les décisions individuelles : Des décisions s\'appliquant à une personne ou à plusieurs personnes spécifiques, comme les décisions d\'nomination d\'un employé, de promotion ou d\'attribution d\'un permis de construction à une personne précise.',
      en: 'Administrative decisions are divided according to their scope of application into two main types: Regulatory decisions: Decisions that contain general and abstract rules applied to an unspecified category of people, such as decrees and regulatory rules. Individual decisions: Decisions that apply to a specific person or persons, such as decisions to appoint an employee, promote them, or grant a building permit to a specific person.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'امتيازات الإدارة في إصدار القرارات',
      fr: 'Privilèges de l\'administration dans l\'émission des décisions',
      en: 'Privileges of Administration in Issuing Decisions'
    },
    description: {
      ar: 'تتمتع الإدارة بامتيازات استثنائية غير مألوفة في علاقات القانون الخاص عند مباشرتها لنشاطها:قرينة المشروعية: يُفترض أن القرار الإداري صحيح وقانوني منذ لحظة صدوره، ويجب تنفيذه لحين إثبات عكس ذلك أمام القضاء.التنفيذ الجبري: تملك الإدارة سلطة إجبار الأفراد على تنفيذ القرارات بالقوة العامة إذا اقتضى الأمر، دون الحاجة للرجوع إلى القضاء',
      fr: 'L\'administration dispose de privilèges exceptionnels dans les relations du droit privé lorsqu\'elle exerce son activité : La présomption de légitimité : On suppose qu\'une décision administrative est correcte et légale dès sa publication, et elle doit être exécutée jusqu\'à preuve du contraire devant les tribunaux. L\'exécution coercitive : L\'administration possède le pouvoir d\'obliger les individus à exécuter les décisions par la force publique si nécessaire, sans avoir à recourir aux tribunaux.',
      en: 'The administration has exceptional privileges in relationships with private law when it exercises its activity: The presumption of legitimacy: It is assumed that an administrative decision is correct and legal from the moment of its issuance, and it must be implemented until proven otherwise before the courts. Coercive execution: The administration has the power to compel individuals to implement decisions by public force if necessary, without having to resort to the courts.'
    }
  },
  
]
      },
      {
        id: 'aa-3',
        title: { ar: 'العقود الإدارية', fr: 'Contrats Administratifs', en: 'Administrative Contracts' },
         videoUrl: 'https://www.youtube.com/watch?v=_rwTjUgQT4s',
        description: { ar: 'العقود العامة والمشتريات.', fr: 'Contrats publics et marchés.', en: 'Public contracts and procurement.' },
       definitions: [
  {
    id: '1',
    title: {
      ar: 'خصائص العقود الإدارية',
      fr: 'Caractéristiques des contrats administratifs',
      en: 'Characteristics of Administrative Contracts'
    },
    description: {
      ar: 'الطرف الإداري: يجب أن تكون الدولة أو إحدى مؤسساتها طرفاً في العقد.خدمة المرفق العام: يرتبط العقد بتنظيم أو إدارة مرفق عام.امتيازات القانون العام: استخدام السلطة العامة لشروط استثنائية في بنود العقد.',
      fr: ' La partie administrative : L\'État ou l\'une de ses institutions doit être partie au contrat. Service d\'utilité publique : Le contrat est lié à l\'organisation ou à la gestion d\'un service public. Privilèges du droit public : Utilisation de pouvoirs publics pour des conditions contractuelles exceptionnelles.',
      en: 'The administrative party: The state or one of its institutions must be a party to the contract. Public utility service: The contract is linked to the organization or management of a public service. Privileges of public law: Use of public powers for exceptional contractual conditions.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'أنواع العقود الإدارية الرئيسية',
      fr: 'Types principaux des contrats administratifs',
      en: 'Main Types of Administrative Contracts'
    },
    description: {
      ar: 'عقد الالتزام (الامتياز): يتولى المتعاقد إدارة مرفق عام على نفقته ومسؤوليته، مستفيداً من الرسوم التي يدفعها المنتفعون.عقد الأشغال العامة: يهدف إلى بناء، صيانة، أو ترميم عقارات لصالح الإدارة.عقد التوريد (المشتريات العامة): تقديم منقولات أو بضائع تحتاجها الإدارة لتسيير أعمالها.عقد النقل: التزام بنقل أشخاص أو مواد لحساب الجهة الإدارية.عقد تقديم الخدمات/الاستشارة: الاستعانة بخبرات مهنية أو فنية',
      fr: ' Contrat de concession : Le contractant gère un service public à ses propres frais et responsabilité, bénéficiant des redevances payées par les usagers. Contrat de travaux publics : Destiné à construire, entretenir ou rénover des biens pour l\'administration. Contrat de fourniture (marché public) : Fournir des biens meubles ou des marchandises nécessaires à l\'administration pour gérer ses opérations. Contrat de transport : Engagement à transporter des personnes ou des matériaux pour le compte de l\'entité administrative. Contrat de prestation de services/consultation : Engager une expertise professionnelle ou technique.',
      en: ' Concession contract: The contractor manages a public facility at their own expense and responsibility, benefiting from the fees paid by the users. Public works contract: Aimed at constructing, maintaining, or renovating properties for the administration. Supply contract (public procurement): Providing movable goods or commodities needed by the administration to manage its operations. Transport contract: Commitment to transport people or materials on behalf of the administrative entity. Service provision/consulting contract: Engaging professional or technical expertise.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'آليات إبرام العقود العامة والمشتريات',
      fr: 'Mécanismes de conclusion des contrats publics et des marchés',
      en: 'Mechanisms of Concluding Public Contracts and Procurements'
    },
    description: {
      ar: 'تتم عملية إبرام العقود العامة وفق مساطر قانونية دقيقة لضمان الشفافية والمنافسة، وتشمل الطرق التالية:المناقصة العامة (أو طلب العروض): دعوة عامة للمتنافسين، حيث يرسو العقد على العرض الأفضل.الممارسة المحدودة: تقتصر الدعوة على مقاولين أو موردين معينين مسبقاً.التراضي (الاتفاق المباشر): التعاقد مع متعاقد معين بالذات دون إعلان أو منافسة في حالات استثنائية (كالاستعجال القصوى).',
      fr: ' Le processus de conclusion des contrats publics suit des procédures légales strictes pour garantir la transparence et la concurrence, et comprend les méthodes suivantes : Appel d\'offres public : Invitation générale aux concurrents, où le contrat est attribué à l\'offre la meilleure. Procédure restreinte : L\'invitation est limitée à des entrepreneurs ou fournisseurs spécifiques préalablement sélectionnés. Accord direct : Contracter avec un entrepreneur spécifique sans annonce ni concurrence dans des cas exceptionnels (comme une urgence extrême).',
      en: 'The process of concluding public contracts follows strict legal procedures to ensure transparency and competition, and includes the following methods: Public tender: General invitation to competitors, where the contract is awarded to the best offer. Restricted procedure: The invitation is limited to specific contractors or suppliers previously selected. Direct agreement: Contracting with a specific contractor without announcement or competition in exceptional cases (such as extreme urgency).'
    }
  },
  
]
      },
      {
        id: 'aa-4',
        title: { ar: 'المسؤولية الإدارية', fr: 'Responsabilité Administrative', en: 'Administrative Liability' },
         videoUrl: 'https://www.youtube.com/watch?v=YSrAwkO1_VU',
        description: { ar: 'مسؤولية الدولة عن الأضرار.', fr: 'Responsabilité de l\'État pour dommages.', en: 'State liability for damages.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'مسؤولية الإدارة على أساس الخطأ',
      fr: 'Responsabilité administrative sur la base de l\'erreur',
      en: 'Administrative liability on the basis of error'
    },
    description: {
      ar: 'الخطأ المرفقي: هو تقصير أو سوء تسيير من المرفق العام، وتتحمل فيه الإدارة المسؤولية.الخطأ الشخصي: خطأ منفصل عن العمل الإداري يرتكبه الموظف بدافع شخصي، وتكون مسؤوليته شخصية.',
      fr: 'Erreur de service : Il s\'agit d\'une négligence ou d\'une mauvaise gestion d\'un service public, pour laquelle l\'administration est responsable. Erreur personnelle : Une erreur distincte du travail administratif commise par un employé pour des raisons personnelles, et sa responsabilité est personnelle.',
      en: 'Service error: It is a negligence or mismanagement of a public service, for which the administration is responsible. Personal error: An error separate from administrative work committed by an employee for personal reasons, and their responsibility is personal.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'مسؤولية الدولة بدون خطأ (نظرية المخاطر)',
      fr: 'Responsabilité de l\'État sans faute (théorie des risques)',
      en: 'State liability without fault (risk theory)'
    },
    description: {
      ar: 'تُلزم الدولة بتعويض الأضرار حتى في غياب الخطأ.تُطبق في حالات معينة مثل: الأضرار الناتجة عن الأشغال العمومية، أو تحمل "أعباء التبعة" لفائدة الغير (كالمشاركة في حملات تلقيح أو مساعدة عمومية أدت إلى ضرر).',
      fr: ' L\'État est tenu de compenser les dommages même en l\'absence de faute. S\'applique dans certains cas tels que : les dommages résultant de travaux publics, ou la prise en charge des "charges de la responsabilité" au profit d\'un tiers (comme la participation à des campagnes de vaccination ou une assistance publique ayant causé un dommage).',
      en: 'The state is required to compensate for damages even in the absence of fault. Applies in certain cases such as: damages resulting from public works, or bearing "liability burdens" for the benefit of a third party (such as participation in vaccination campaigns or public assistance that caused damage).'
    }
  },
  {
    id: '3',
    title: {
      ar: 'أركان قيام المسؤولية',
      fr: 'Éléments de la responsabilité',
      en: 'Elements of responsibility'
    },
    description: {
      ar: 'الضرر: يجب أن يكون محققاً ومباشراً ومصيباً لمصلحة مشروعة.علاقة السببية: إثبات أن الضرر هو النتيجة المباشرة لفعل الإدارة.',
      fr: 'Le dommage : Il doit être constaté, direct et préjudiciable pour un intérêt légitime. Relation de causalité : Démontrer que le dommage est la conséquence directe de l\'acte de l\'administration.',
      en: 'The damage: It must be established, direct and prejudicial to a legitimate interest. Causal relationship: Prove that the damage is the direct consequence of the administration\'s act.'
    }
  },

]
      },
      {
        id: 'aa-5',
        title: { ar: 'الإجراءات الإدارية', fr: 'Procédures Administratives', en: 'Administrative Procedures' },
                 videoUrl: 'https://www.youtube.com/watch?v=66zIWbTfi6E&list=PLSCmRd-XdzaMBd7FUB9zqPNBsrKrFHZjL&index=4',

        description: { ar: 'كيفية عمل الوكالات.', fr: 'Fonctionnement des agences.', en: 'How agencies operate.' },
     definitions: [
  {
    id: '1',
    title: {
      ar: 'أنواع الوكالات الإدارية',
      fr: 'Types d\'agences administratives',
      en: 'Types of Administrative Agencies'
    },
    description: {
      ar: 'الوكالة العامة: تُعطي الوكيل صلاحيات واسعة لإدارة شؤون وأعمال الموكل دون تحديد دقيق لنوع المعاملة.الوكالة الخاصة: تقتصر على القيام بإجراء إداري أو قانوني محدد بدقة (مثل: سحب وثائق إدارية، تمثيل في مباراة، أو استلام شهادات).',
      fr: 'Procuration générale : donne à l\'agent de larges pouvoirs pour gérer les affaires et les affaires du mandant sans préciser précisément le type de transaction. Procuration spéciale : se limite à l\'exécution d\'une procédure administrative ou judiciaire précisément définie (telle que : retrait de documents administratifs, représentation à un concours ou obtention d\'attestations). ',
      en: 'General power of attorney: gives the agent broad powers to manage the affairs and business of the principal without precisely specifying the type of transaction. Special power of attorney: is limited to carrying out a precisely defined administrative or legal procedure (such as: withdrawing administrative documents, representation in a competition, or receiving certificates). '
    }
  },
  {
    id: '2',
    title: {
      ar: 'خطوات عمل وكالة إدارية',
      fr: 'Étapes de fonctionnement d\'une agence administrative',
      en: 'Steps for Operating an Administrative Agency'
    },
    description: {
      ar: 'تتمثل إجراءات إبرام وكالة صحيحة ومعترف بها لدى الإدارات العمومية في الخطوات التالية:تحديد الصلاحيات ونوع الوكالة: حدد بدقة ما إذا كانت عامة أو خاصة، وما هي المهام المحددة الموكلة للوكيل (استلام، توقيع، إيداع طلبات).جمع الوثائق الأساسية:البطاقة الوطنية للموكل والوكيل.تفاصيل ومعلومات الاتصال والعنوان لكلا الطرفين.تحرير الوثيقة: كتابة عقد الوكالة متضمناً موافقة "الموكل" الطوعية.التصديق (المصادقة والإمضاء): التوجه إلى السلطات المحلية (المقاطعة/الملحقة الإدارية أو البلدية) لإمضاء الوثيقة والمصادقة على صحة التوقيع.سجل الوكالات: بالنسبة للوكالات المتعلقة بالحقوق العينية أو الإدارية المعقدة، قد يتطلب الأمر تسجيلها لدى كتابة الضبط بالمحاكم الابتدائية.',
      fr: 'Les démarches pour conclure une agence valable reconnue par les administrations publiques sont représentées dans les étapes suivantes : Déterminer les pouvoirs et le type d\'agence : déterminer précisément si elle est publique ou privée, et quelles sont les tâches spécifiques assignées à l\'agent (réception, signature, dépôt des demandes). Collecte des documents de base : les cartes nationales d\'identité du mandant et de l\'agent. Détails, coordonnées et adresse des deux parties. Rédaction du document : rédaction du contrat d\'agence incluant le consentement volontaire du « donneur d\'ordre ». Certification (authentification et signature) : se rendre auprès des autorités locales (département/attaché administratif ou commune) pour signer le document et authentifier l\'authenticité de la signature. Registre des agences : Pour les agences liées à des droits administratifs réels ou complexes, il peut être nécessaire de les inscrire au greffe du tribunal de première instance.',
      en: 'The procedures for concluding a valid agency recognized by public administrations are represented in the following steps: Determine the powers and type of agency: precisely determine whether it is public or private, and what are the specific tasks assigned to the agent (receiving, signing, filing applications). Collecting basic documents: the national ID cards of the principal and the agent. Details, contact information and address for both parties. Drawing up the document: writing the agency contract including the voluntary consent of the “principal.” Certification (authentication and signature): going to the local authorities (district/administrative attaché or The municipality) to sign the document and authenticate the authenticity of the signature. Register of agencies: For agencies related to real or complex administrative rights, it may be necessary to register them with the clerk of the court of first instance'
    }
  },
  
]
      },
      {
        id: 'aa-6',
        title: { ar: 'قانون الخدمة العامة', fr: 'Droit de la Fonction Publique', en: 'Public Service Law' },
         videoUrl: 'https://www.youtube.com/watch?v=zjMY_v_lMEs&list=PLSCmRd-XdzaMBd7FUB9zqPNBsrKrFHZjL&index=6',
        description: { ar: 'حقوق وواجبات الموظفين العموميين.', fr: 'Droits et devoirs des fonctionnaires.', en: 'Rights and duties of civil servants.' },
       definitions: [
  {
    id: '1',
    title: {
      ar: ' حقوق الموظفين العموميين',
      fr: ' les droits des fonctionnaires',
      en: ' Rights of Civil Servants'
    },
    description: {
      ar: 'يُمنح الموظف العمومي عدة حقوق أساسية لتمكينه من أداء مهامه في ظروف ملائمة، منها:الحق في الأجر: يتقاضى الموظف راتباً يتناسب مع درجته ورتبته، بالإضافة إلى التعويضات العائلية والعلاوات وفقاً للقانون.الحق في التكوين والترقية: الاستفادة من برامج التكوين المستمر لتحسين المهارات، والترقي في الرتب والدرجات طوال مساره المهني.الحق النقابي: ممارسة العمل النقابي والانخراط في الهيئات الممثلة للموظفين وفق الشروط القانونية.الحق في الحماية: تلتزم الإدارة بحماية الموظف من أي تهديد أو إهانة أو اعتداء قد يتعرض له أثناء أو بمناسبة أداء مهامه.الحق في الرخص والعطل: الاستفادة من العطل السنوية، الرخص المرضية، ورخص الأمومة وفقاً للتشريع الجاري به العمل.',
      fr: 'Le fonctionnaire se voit accorder plusieurs droits fondamentaux pour lui permettre d\'exercer ses fonctions dans des conditions appropriées, notamment : Le droit à la rémunération : le fonctionnaire reçoit un salaire proportionnel à son grade et à son rang, en plus des indemnités familiales et des primes conformément à la loi. Le droit à la formation et à la promotion : bénéficier de programmes de formation continue pour améliorer les compétences, et promotion dans les rangs et les grades tout au long de sa carrière. Le droit syndical : exercer le travail syndical et adhérer aux organes représentatifs des employés selon les conditions légales. Le droit à la protection : l\'administration s\'engage à protéger l\'employé de toute menace, insulte ou agression pouvant survenir pendant ou à l\'occasion de l\'exercice de ses fonctions. Le droit aux congés et aux vacances : bénéficier des congés annuels, des congés maladie, et des congés maternité conformément à la législation en vigueur.',
      en: ' Civil servants are granted several basic rights to enable them to perform their duties in suitable conditions, including: The right to remuneration: The civil servant receives a salary commensurate with their grade and rank, in addition to family allowances and bonuses according to the law. The right to training and promotion: Benefit from continuous training programs to improve skills, and promotion in ranks and grades throughout their career. The right to unionization: Engage in union work and join representative bodies for employees under legal conditions. The right to protection: The administration is committed to protecting the employee from any threat, insult, or assault that may occur during or on the occasion of performing their duties. The right to leave and vacations: Benefit from annual leave, sick leave, and maternity leave according to applicable legislation.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'ثانياً: واجبات والتزامات الموظفين العموميين',
      fr: 'Devoirs et obligations des fonctionnaires',
      en: 'Duties and Obligations of Civil Servants'
    },
    description: {
      ar: 'تُلزم القوانين المنظمة للخدمة العامة الموظف باحترام قواعد السلوك المهني وتكريس وقته للعمل، ومن أبرز هذه الواجبات:احترام القانون والسلطة: العمل على احترام سلطة الدولة، والتطبيق السليم للقوانين والتنظيمات الجاري بها العمل.أداء المهام شخصياً: تنفيذ المهام الموكلة إليه بعناية وإخلاص، وتكريس وقت العمل بالكامل لخدمة المرفق العام.كتمان السر المهني: يُمنع على الموظف إفشاء أسرار الوظيفة أو الكشف عن محتوى أي وثيقة إدارية يطلع عليها بحكم عمله.حياد الإدارة: تجنب أي ممارسة من شأنها المساس بحياد المرفق العام، وعدم استغلال المنصب لأغراض شخصية.الامتناع عن العمل المأجور في القطاع الخاص: يُحظر على الموظف ممارسة أي نشاط مهني حر يدر عليه دخلاً موازياً (باستثناء بعض الأنشطة العلمية أو الفنية التي لا تتنافى مع مهامه).الالتزام بالحضور وعدم الانقطاع: احترام مواعيد العمل الرسمية، ويُعتبر أي تغيب غير مبرر إخلالاً بالواجبات يعرض صاحبه للعقوبات التأديبية (مثل الانقطاع عن العمل الذي قد يؤدي إلى اعتبار الموظف في حالة "ترك الوظيفة")',
      fr: 'Les lois qui réglementent la fonction publique obligent le salarié à respecter les règles de déontologie et à consacrer son temps au travail. Les plus importants de ces devoirs sont : Respect de la loi et de l\'autorité : œuvrer au respect de l\'autorité de l\'État et appliquer correctement les lois et règlements en vigueur. Effectuer personnellement les tâches : effectuer les tâches qui lui sont assignées avec soin et sincérité, et consacrer tout le temps de travail au service de l\'établissement public. Dissimulation du secret professionnel : Il est interdit au salarié de divulguer des secrets de travail ou de révéler le contenu de tout document administratif auquel il a accès en raison de son travail. Impartialité de l\'administration : éviter toute pratique qui porterait atteinte à la neutralité de l\'établissement public, et ne pas exploiter la position à des fins personnelles. Abstention de travail rémunéré dans le secteur privé : Il est interdit au salarié d\'exercer toute activité professionnelle indépendante génératrice de revenus parallèles (à l\'exception de certaines activités scientifiques ou artistiques qui Ce qui n\'est pas incompatible avec ses fonctions). Engagement de présence et de non-interruption : le respect des horaires officiels de travail, et toute absence injustifiée est considérée comme un manquement aux devoirs qui expose son titulaire à des sanctions disciplinaires (telles que l\'absence du travail, pouvant conduire à considérer le salarié en état de « quittance »).',
      en: 'The laws regulating public service oblige the employee to respect the rules of professional conduct and devote his time to work. The most prominent of these duties are: Respect for the law and authority: work to respect the authority of the state, and properly implement the laws and regulations in force. Perform tasks personally: carry out the tasks assigned to him with care and sincerity, and devote the entire working time to serving the public facility. Concealment of professional secrets: The employee is prohibited from divulging job secrets or revealing the content of any administrative document that he has access to by virtue of his work. Impartiality of administration: avoiding any practice that would prejudice the neutrality of the public facility, and not Exploiting the position for personal purposes. Refraining from paid work in the private sector: The employee is prohibited from practicing any self-employed professional activity that generates parallel income (with the exception of some scientific or artistic activities) Which are not inconsistent with his duties). Commitment to attendance and non-interruption: respecting official work hours, and any unjustified absence is considered a breach of duties that exposes its owner to disciplinary penalties (such as absence from work, which may lead to the employee being considered in a state of “leaving the job”)..'
    }
  },
  
]
      }
    ]
  },
  {
    id: 'civil-liability',
    title: {
      ar: 'المسؤولية المدنية',
      fr: 'Responsabilité Civile',
      en: 'Civil Liability'
    },
    description: {
      ar: 'تحليل قانون الضرر، والإهمال، والأضرار، والتعويضات المدنية عن السلوك الخاطئ.',
      fr: 'Analyse du droit de la responsabilité délictuelle, de la négligence et des recours civils.',
      en: 'Analysis of tort law, negligence, damages, and civil remedies for wrongful conduct.'
    },
    instructor: 'Prof. Dr. Malik Mostapha',
    image: 'https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'cl-1',
        title: { ar: 'المسؤولية القائمة على الخطأ', fr: 'Responsabilité pour Faute', en: 'Fault-Based Liability' },
         videoUrl: 'https://www.youtube.com/watch?v=nVzt0r6jRAk',
        description: { ar: 'المسؤولية الناشئة عن الإهمال.', fr: 'Responsabilité due à la négligence.', en: 'Liability arising from negligence.' },
      definitions: [
  {
    id: '1',
    title: {
      ar: 'المسؤولية القائمة على الخطأ (المسؤولية التقصيرية)',
      fr: ' Responsabilité pour Faute (Responsabilité délictuelle)',
      en: ' Fault-Based Liability (Tort Liability)'
    },
    description: {
      ar: 'تقوم هذه المسؤولية على فكرة "الخطأ الشخصي"، حيث لا يُلزم الشخص بالتعويض إلا إذا ارتكب خطأً ثابتاً تسبب في ضرر للغير. وتتطلب قيام ثلاثة أركان أساسية:الخطأ: سلوك غير مشروع يصدر عن إدراك وتمييز، ويتمثل في الإخلال بالالتزام القانوني بعدم الإضرار بالغير.الضرر: الأذى المادي (مثل الخسارة المالية) أو المعنوي (مثل الألم النفسي أو السمعة) الذي يلحق بالمضرور.العلاقة السببية: إثبات أن الضرر المذكور هو نتيجة مباشرة وحتمية للخطأ المرتكب.',
      fr: ' Cette responsabilité repose sur l\'idée de "faute personnelle", où une personne n\'est tenue de compenser que si elle a commis une faute avérée qui a causé un préjudice à autrui. Elle nécessite la présence de trois éléments essentiels : La faute : un comportement illicite émanant d\'une conscience et d\'une distinction, consistant en la violation de l\'obligation légale de ne pas nuire à autrui. Le dommage : le préjudice matériel (comme la perte financière) ou moral (comme la douleur psychologique ou la réputation) subi par la victime. Le lien de causalité : prouver que le dommage mentionné est une conséquence directe et inévitable de la faute commise.',
      en: ' This liability is based on the idea of "personal fault," where a person is only required to compensate if they have committed a proven fault that caused harm to others. It requires the presence of three essential elements: Fault: an unlawful behavior emanating from awareness and distinction, consisting of the violation of the legal obligation not to harm others. Damage: material (such as financial loss) or moral (such as psychological pain or reputation) harm suffered by the victim. Causal link: proving that the mentioned damage is a direct and inevitable consequence of the committed fault.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'المسؤولية القائمة على أساس آخر (المسؤولية الموضوعية)',
      fr: 'Responsabilité basée sur une autre base (responsabilité objective)',
      en: 'Liability based on another basis (objective liability)'
    },
    description: {
      ar: 'في بعض الحالات، يقرر القانون قيام المسؤولية وتحمل التعويض دون اشتراط إثبات الخطأ من جانب الشخص المسؤول، ومن أبرز صورها:المسؤولية عن فعل الغير: كمسؤولية الأب عن أفعال أبنائه القصر، أو مسؤولية المتبوع (المشغل) عن أعمال تابعه (موظفه) أثناء أداء وظيفته.المسؤولية عن الأشياء: كالمسؤولية عن الأضرار التي تسببها الحيوانات، أو انهيار المباني، أو حوادث السيارات.',
      fr: 'Dans certains cas, la loi décide de la responsabilité et de l\'indemnisation sans exiger la preuve de la faute de la personne responsable, et parmi les formes les plus évidentes : la responsabilité pour l\'acte d\'autrui : comme la responsabilité du père pour les actes de ses enfants mineurs, ou la responsabilité du principal (employeur) pour les actes de ses subordonnés (employés) pendant l\'exercice de leurs fonctions. La responsabilité pour les choses : comme la responsabilité pour les dommages causés par les animaux, ou l\'effondrement des bâtiments, ou les accidents de voiture.',
      en: 'In some cases, the law determines liability and compensation without requiring proof of fault from the responsible person, and among the most evident forms are: liability for the acts of others: such as the responsibility of a father for the actions of his minor children, or the responsibility of a principal (employer) for the actions of his subordinates (employees) while performing their duties. Liability for things: such as the responsibility for damages caused by animals, or the collapse of buildings, or car accidents.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'أنواع المسؤولية القائمة على الخطأ',
      fr: 'Types de responsabilité basée sur la faute',
      en: 'Types of Liability Based on Fault'
    },
    description: {
      ar: 'تتفرع المسؤولية القائمة على الخطأ إلى نوعين رئيسيين يحددان كيفية إثبات الخطأ:المسؤولية عن العمل الشخصي (الخطأ الواجب الإثبات): الأصل العام، وفيه يقع عبء الإثبات كاملاً على المضرور، حيث يجب عليه إثبات الخطأ والضرر والسببية.المسؤولية عن فعل الغير أو الأشياء (الخطأ المفترض): في بعض الحالات، يفترض القانون وقوع الخطأ من المسؤول (مثل مسؤولية الأب عن ابنه القاصر أو المتبوع عن أعمال تابعه). ويكفي المضرور إثبات الضرر والسببية، مع إعطاء المسؤول الحق في نفي الخطأ عن نفسه إن أمكن.',
      fr: ' La responsabilité basée sur la faute se divise en deux types principaux qui déterminent comment prouver la faute : La responsabilité pour le travail personnel (faute à prouver) : la règle générale, où la charge de la preuve incombe entièrement à la victime, qui doit prouver la faute, le dommage et la causalité. La responsabilité pour l\'acte d\'autrui ou des choses (faute présumée) : dans certains cas, la loi présume que la faute est commise par le responsable (comme la responsabilité du père pour son enfant mineur ou du principal pour les actes de son subordonné). Il suffit que la victime prouve le dommage et la causalité, avec le droit pour le responsable de nier la faute s\'il peut.',
      en: 'Liability based on fault is divided into two main types that determine how fault is proven: Liability for personal work (fault to be proven): the general rule, where the burden of proof falls entirely on the victim, who must prove fault, damage, and causation. Liability for the acts of others or things (presumed fault): in some cases, the law presumes that the fault is committed by the responsible party (such as the responsibility of a father for his minor child or the responsibility of a principal for the actions of his subordinate). The victim only needs to prove damage and causation, with the responsible party having the right to deny fault if possible.'
    }
  },
  
]
      },
      {
        id: 'cl-2',
        title: { ar: 'المسؤولية الصارمة', fr: 'Responsabilité Objective', en: 'Strict Liability' },
         videoUrl: 'https://www.youtube.com/watch?v=UykTcuWuZaM&t=12s',
        description: { ar: 'المسؤولية بدون إثبات الخطأ.', fr: 'Responsabilité sans faute prouvée.', en: 'Liability without proof of fault.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'الأساس القانوني',
      fr: 'Fondement juridique',
      en: 'Legal Basis'
    },
    description: {
      ar: 'تعتمد على نظرية "تحمل التبعة والمخاطر"، أي أن من يخلق نشاطاً محفوفاً بالمخاطر يجب أن يتحمل نتائج هذا الخطر.',
      fr: 'Dépend de la théorie de "la responsabilité pour les risques", c\'est-à-dire que celui qui crée une activité risquée doit assumer les conséquences de ce risque.',
      en: 'Depends on the theory of "liability for risks", meaning that whoever creates a risky activity must assume the consequences of that risk.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'عناصرها',
      fr: 'Éléments',
      en: 'Elements'
    },
    description: {
      ar: 'تتطلب فقط إثبات حدوث الضرر، ووجود علاقة سببية بين فعل الشخص والضرر، ولا يتم البحث عن القصد أو الإهمال.',
      fr: 'Elle exige uniquement la preuve de l\'occurrence du dommage et l\'existence d\'une relation de causalité entre l\'acte de la personne et le dommage, sans recherche de l\'intention ou de la négligence.',
      en: 'It only requires proof of the occurrence of damage and the existence of a causal relationship between the person\'s act and the damage, without searching for intent or negligence.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'مجالات التطبيق',
      fr: 'Domaines d\'application',
      en: 'Areas of Application'
    },
    description: {
      ar: ' تُطبق عادة في قضايا المسؤولية عن المنتجات المعيبة، حوادث السير، أضرار الحيوانات، والأنشطة الصناعية الخطيرة.',
      fr: 'Elle est appliquée généralement dans les cas de responsabilité pour produits défectueux, accidents de la route, dommages causés par les animaux, et activités industrielles dangereuses.',
      en: 'It is usually applied in cases of liability for defective products, road accidents, damages caused by animals, and dangerous industrial activities.'
    }
  },
  {
    id: '4',
    title: {
      ar: 'حالات الإعفاء',
      fr: 'Cas d\'exemption',
      en: 'Cases of Exemption'
    },
    description: {
      ar: ' لا يمكن للمسؤول التهرب من التعويض إلا بإثبات وجود سبب أجنبي لا يد له فيه (مثل: القوة القاهرة، خطأ الغير، أو الخطأ الجسيم للمتضرر الذي قطع رابطة السببية).',
      fr: 'Le responsable ne peut échapper à l\'indemnisation que s\'il prouve l\'existence d\'une cause étrangère qui n\'a pas de lien avec lui (comme : force majeure, faute d\'un tiers, ou faute grave de la victime qui a rompu le lien de causalité).',
      en: 'The responsible party can only escape compensation if they prove the existence of a foreign cause that has no connection with them (such as: force majeure, third-party fault, or gross fault of the victim that broke the causal link).'
    }
  }
]
      },
      {
        id: 'cl-3',
        title: { ar: 'السببية والأضرار', fr: 'Causalité/Dommages', en: 'Causation/Damages' },
                 videoUrl: 'https://www.youtube.com/watch?v=z9g4oGNSpDg',

        description: { ar: 'الرابط بين الفعل والضرر.', fr: 'Le lien entre l\'acte et le préjudice.', en: 'The link between act and harm.' },
    definitions: [
  {
    id: '1',
    title: {
      ar: 'الرابط بين الفعل والضرر (علاقة السببية)',
      fr: 'La relation de causalité entre l\'acte et le dommage',
      en: 'The link between the action and the damage (causation)'
    },
    description: {
      ar: 'السببية هي الرابط القانوني الذي يجعل الخطأ هو السبب الفعال والمباشر في وقوع الضرر، بحيث لو انتفى الفعل لما وقع الضرر وتقسم إلى عدة حالات:السبب المباشر والمنتج: يُعتبر الفعل مسؤولاً إذا كان هو السبب الرئيسي (المُنتج) الذي يؤدي عادةً وبشكل مباشر إلى النتيجة الضارة.السبب العارض: لا يترتب التعويض إذا كان الفعل مجرد سبب عرضي ساهم في وقوع الضرر دون أن يكون هو المحدث الفعلي له',
      fr: ' La causalité est le lien juridique qui fait de l\’erreur la cause effective et directe de la survenance du dommage, de sorte que si l\’acte ne s\’était pas produit, le dommage ne se serait pas produit. Il se divise en plusieurs cas : Cause directe et productive : L\'acte est considéré comme responsable s\'il est la cause principale (le produit) qui conduit habituellement et directement au résultat dommageable. Cause fortuite : L\'indemnisation n\'a pas lieu si le fait n\'est qu\'une cause fortuite qui a contribué à la survenance du dommage sans en être la cause réelle.',
      en: 'Causation is the legal link that makes the error the effective and direct cause of the occurrence of damage, such that if the act had not occurred, the damage would not have occurred. It is divided into several cases: Direct and productive cause: The act is considered responsible if it is the main cause (product) that usually and directly leads to the harmful result. Incidental cause: Compensation does not ensue if the act is merely an incidental cause that contributed to the occurrence of the damage without being the actual cause of it.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'حالات انقطاع علاقة السببية',
      fr: 'Cas de discontinuité de causalité ',
      en: 'Cases of discontinuity of causality'
    },
    description: {
      ar: 'تنقطع الرابطة بين الفعل والضرر وبالتالي تسقط المسؤولية عن المدعى عليه إذا تداخلت عوامل أخرى أدت للضرر، وتشمل:القوة القاهرة أو الحادث الفجائي: كوارث طبيعية لا يمكن توقعها أو دفعها.خطأ المضرور نفسه: إذا كان تصرّف المتضرر هو السبب الرئيسي والفعال في إلحاق الضرر بنفسه.خطأ الغير: إذا تسبب شخص آخر (طرف ثالث) في وقوع الضرر بشكل مستقل عن فعل المدعى عليه.',
      fr: 'Le lien entre l\'acte et le dommage est rompu et la responsabilité incombe donc au défendeur si d\'autres facteurs interviennent qui ont conduit au dommage, notamment : Force majeure ou accident soudain : catastrophes naturelles qui ne peuvent être prévues ou évitées. La faute de la personne lésée elle-même : si l\'action de la personne lésée a été la cause principale et effective du dommage lui-même. La faute des tiers : si une autre personne (un tiers) provoque la survenance du dommage indépendamment de l\'action du défendeur.',
      en: 'The connection between the act and the damage is severed, and thus responsibility falls from the defendant if other factors intervene that led to the damage, including: Force majeure or sudden accident: natural disasters that cannot be expected or prevented. The fault of the injured person himself: if the action of the injured party was the main and effective cause of causing the damage to himself. The fault of third parties: if another person (a third party) causes the damage to occur independently of the action of the defendant.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'أنواع الأضرار القابلة للتعويض',
      fr: 'Types de dommages indemnisables',
      en: 'Types of compensable damages'
    },
    description: {
      ar: 'لا يُلزم مرتكب الفعل بالتعويض إلا إذا كان الضرر متحققاً ومثبتاً، ويُقسم إلى:الضرر المادي: الأذى الذي يصيب الذمة المالية للمتضرر أو جسده (مثل: تلف الممتلكات، تكاليف العلاج الطبي، أو خسارة الدخل).الضرر المعنوي (الأدبي): الأذى النفسي أو الحسي الذي يصيب الشخص (مثل: الآلام النفسية، تشويه السمعة، أو الحزن لفقدان عزيز)',
      fr: 'L’auteur n’est tenu d’indemniser que si le dommage est réel et prouvé et se divise en : Dommage matériel : dommage qui touche le patrimoine financier ou l’intégrité physique de la personne concernée (tels que : dommages matériels, frais de soins médicaux ou perte de revenus). Dommage moral (moral) : dommage psychologique ou sensoriel qui arrive à une personne (tel que : douleur psychologique, réputation ternie ou chagrin suite à la perte d\'un être cher).',
      en: 'The perpetrator is not obligated to compensate unless the damage is real and proven, and it is divided into: Material damage: damage that befalls the affected person’s financial assets or body (such as: property damage, medical treatment costs, or loss of income). Moral (moral) damage: psychological or sensory damage that befalls a person (such as: psychological pain, tarnish reputation, or grief over the loss of a loved one).'
    }
  },
  
]
      },
      {
        id: 'cl-4',
        title: { ar: 'المسؤولية التعاقدية', fr: 'Responsabilité Contractuelle', en: 'Contractual Liability' },
        videoUrl: 'https://www.youtube.com/watch?v=veU2ghqDVyE',
        description: { ar: 'الإخلال بالالتزامات التعاقدية.', fr: 'Violation des obligations contractuelles.', en: 'Breach of contractual obligations.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: ' صور الإخلال بالالتزامات التعاقدية',
      fr: 'Formes de violation des obligations contractuelles',
      en: 'Forms of breach of contractual obligations'
    },
    description: {
      ar: 'يتحقق الإخلال ويستوجب المسؤولية في الحالات الآتية:عدم التنفيذ الكلي: امتناع المدين تماماً عن أداء التزامه (مثل عدم تسليم البضاعة المباعة).التنفيذ المتأخر: قيام المدين بتنفيذ التزامه ولكن بعد انقضاء الموعد المتفق عليه، مما يلحق ضرراً بالدائن.التنفيذ المعيب أو الناقص: تنفيذ الالتزام ولكن بصورة تخالف شروط العقد ومواصفاته (مثل تسليم بضاعة بمواصفات أقل من المتفق عليها)',
      fr: 'Un manquement survient et engage la responsabilité dans les cas suivants : Inexécution totale : Absence totale du débiteur d’exécuter son obligation (telle que défaut de livraison des marchandises vendues). Exécution tardive : exécution par le débiteur de son obligation mais après la date convenue, ce qui cause un préjudice au créancier. Mise en œuvre défectueuse ou incomplète : mise en œuvre de l\'obligation mais d\'une manière qui viole les termes et spécifications du contrat (par exemple, livrer des marchandises avec des spécifications inférieures à celles convenues).',
      en: 'Breach occurs and requires liability in the following cases: Total non-performance: The debtor’s complete abstention from performing his obligation (such as failure to deliver the sold goods). Late implementation: The debtor’s implementation of his obligation but after the agreed-upon date has passed, which causes harm to the creditor. Defective or incomplete implementation: Implementing the obligation but in a manner that violates the terms and specifications of the contract (such as delivering goods with specifications lower than those agreed upon).'
    }
  },
  {
    id: '2',
    title: {
      ar: 'أركان المسؤولية العقدية',
      fr: 'Éléments de responsabilité contractuelle',
      en: 'Elements of contractual liability'
    },
    description: {
      ar: 'لكي تقوم المسؤولية ويحق للدائن المطالبة بالتعويض، يجب توافر ثلاثة أركان أساسية:الخطأ العقدي: ثبوت تقصير المدين في تنفيذ ما التزم به سواء ببذل عناية أو تحقيق نتيجة.الضرر: الخسارة المادية أو المعنوية التي لحقت بالدائن نتيجة هذا الإخلال.العلاقة السببية: أن يكون الضرر هو النتيجة المباشرة والأساسية للخطأ العقدي المرتكب',
      fr: 'Pour que la responsabilité soit engagée et que le créancier ait le droit de réclamer réparation, trois éléments fondamentaux doivent être présents : Erreur contractuelle : négligence avérée du débiteur dans l\'exécution de ce à quoi il s\'est engagé, que ce soit en faisant preuve de diligence ou en obtenant un résultat. Dommage : la perte matérielle ou morale subie par le créancier du fait de ce manquement. Relation causale : que le dommage est la conséquence directe et fondamentale de l\'erreur contractuelle commise.',
      en: 'In order for responsibility to arise and the creditor to have the right to claim compensation, three basic elements must be present: Contractual error: proven negligence of the debtor in carrying out what he committed himself to, whether by exercising care or achieving a result. Damage: the material or moral loss suffered by the creditor as a result of this breach. Causal relationship: that the damage is the direct and fundamental result of the contractual error committed.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'الإعفاء من المسؤولية',
      fr: 'Exonération de responsabilité',
      en: 'Exemption from liability'
    },
    description: {
      ar: 'يمكن للمدين دفع المسؤولية عن نفسه إذا أثبت أن عدم التنفيذ يرجع إلى سبب أجنبي لا يد له فيه، مثل:القوة القاهرة أو الحادث الفجائي: ظروف خارجية غير متوقعة تجعل تنفيذ الالتزام مستحيلاً (كالكوارث الطبيعية).خطأ الدائن: إذا كان فعل الدائن هو السبب المباشر في عدم تمكن المدين من الوفاء بالتزامه.فعل الغير: تدخل طرف ثالث تسبب بشكل مباشر في منع المدين من أداء التزامه.',
      fr: 'Le débiteur peut assumer sa responsabilité pour son propre compte s\'il prouve que l\'inexécution est due à une cause étrangère indépendante de sa volonté, telle que : force majeure ou accident soudain : circonstances extérieures imprévues qui rendent impossible l\'exécution de l\'obligation (telles que catastrophes naturelles). Faute du créancier : si l’action du créancier est la cause directe de l\’incapacité du débiteur à remplir son obligation. Acte de tiers : intervention d\'un tiers qui empêche directement le débiteur d\'exécuter son obligation.',
      en: 'The debtor can pay responsibility on his own behalf if he proves that the non-performance is due to a foreign cause beyond his control, such as: force majeure or sudden accident: unforeseen external circumstances that make the implementation of the obligation impossible (such as natural disasters). Creditor’s fault: if the creditor’s action is the direct cause of the debtor’s inability to fulfill his obligation. Act of third parties: intervention of a third party that directly causes the debtor to be prevented from performing his obligation.'
    }
  },
  {
    id: '4',
    title: {
      ar: 'الآثار المترتبة على الإخلال',
      fr: 'Conséquences de la violation',
      en: 'Consequences of the breach'
    },
    description: {
      ar: 'يترتب على ثبوت المسؤولية التعاقدية حق الدائن في المطالبة بـ:التنفيذ العيني: إجبار المدين قانوناً على تنفيذ التزامه الأصلي إذا كان ذلك لا يزال ممكناً.الفسخ: في حال كان الإخلال جسيماً، يحق للدائن المطالبة بفسخ العقد وإعادة الطرفين إلى الحالة التي كانا عليها قبل التعاقد.التعويض: المطالبة بجبر الضرر عما لحق الدائن من خسارة وما فاته من كسب.',
      fr: 'L\’établissement de la responsabilité contractuelle donne au créancier le droit d\’exiger : L\’exécution en nature : obliger légalement le débiteur à exécuter son obligation initiale si cela est encore possible. Annulation : Si le manquement est grave, le créancier a le droit d\'exiger l\'annulation du contrat et le retour des deux parties dans l\'état dans lequel elles se trouvaient avant la conclusion du contrat. Compensation : exiger réparation de la perte subie par le créancier et du gain qu\'il a perdu.',
      en: 'BEstablishing contractual liability results in the creditor\’s right to demand: In-kind execution: legally forcing the debtor to carry out his original obligation if that is still possible. Cancellation: If the breach is serious, the creditor has the right to demand annulment of the contract and return the two parties to the state they were in before the contract was made. Compensation: demanding reparation for the loss the creditor has suffered and the gain he has lost.'
    }
  }
]
      },
      {
        id: 'cl-5',
        title: { ar: 'مبادئ قانون الضرر', fr: 'Principes de la Responsabilité Délictuelle', en: 'Tort Law Principles' },
                videoUrl: '',

        description: { ar: 'أسس الأخطاء المدنية.', fr: 'Fondements des délits civils.', en: 'Foundations of civil wrongs.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'لركن الأول: الخطأ (الفعل الضار)',
      fr: 'Le premier pilier : l’erreur (acte nuisible)',
      en: 'The first pillar: error (harmful act)'
    },
    description: {
      ar: 'هو الإخلال بالتزام قانوني عام بعدم الإضرار بالغير، أو الانحراف عن السلوك المألوف للشخص العادي. ينقسم إلى نوعين:الخطأ العمدي: القصد والإرادة في إلحاق الأذى بالغير.الخطأ غير العمدي (الإهمال أو التقصير): عدم اتخاذ الحيطة والحذر الذي تفرضه القوانين.التعسف في استعمال الحق: يحدث عندما يستخدم الشخص حقه القانوني بهدف الإضرار بالغير، أو تحقيق مصلحة تافهة مقارنة بالضرر..',
      fr: 'Il s’agit d’une violation d’une obligation légale générale de ne pas nuire à autrui, ou d’un écart par rapport au comportement habituel d’une personne ordinaire. Elle se divise en deux types : Erreur intentionnelle : l\'intention et la volonté de causer du tort à autrui. Erreur involontaire (négligence ou négligence) : non-respect des précautions et de la prudence requises par les lois. Abus de droit : il y a lorsqu\'une personne utilise son droit légal dans le but de nuire à autrui ou d\'atteindre un intérêt insignifiant par rapport au préjudice.',
      en: 'It is a breach of a general legal obligation not to harm others, or a deviation from the usual behavior of an ordinary person. It is divided into two types: Intentional error: the intention and will to cause harm to others. Unintentional error (negligence or negligence): failure to take the precaution and caution required by the laws. Abuse of the right: occurs when a person uses his legal right with the aim of harming others, or achieving a trivial interest compared to the harm.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' الركن الثاني: الضرر',
      fr: 'Le deuxième élément : le préjudice',
      en: 'The second element: harm'
    },
    description: {
      ar: 'هو الأذى الذي يلحق بالشخص في ماله أو جسده أو شرفه أو عاطفته، ويشترط فيه أن يكون محققاً ومباشراً. يُصنف إلى:ضرر مادي: الخسارة المالية التي لحقت بالمتضرر وما فاته من كسب.ضرر معنوي (أدبي): الألم النفسي أو الحزن أو المساس بالاعتبار والكرامة.',
      fr: 'Il s’agit d’un préjudice causé à une personne dans son argent, son corps, son honneur ou son affection, et il doit être vérifié et immédiat. Il est classé en : Dommages matériels : la perte financière subie par la personne affectée et le manque à gagner. Dommage moral (moral): douleur psychologique, tristesse ou atteinte au respect et à la dignité.',
      en: 'It is harm caused to a person in his money, body, honor, or affection, and it must be verified and immediate. It is classified into: Material damage: the financial loss suffered by the affected person and the loss of earnings. Moral (moral) damage: psychological pain, sadness, or damage to respect and dignity.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'الركن الثالث: علاقة السببية',
      fr: 'Le troisième pilier : la relation causale',
      en: 'The third pillar: causal relationship'
    },
    description: {
      ar: 'يجب قانوناً أن يكون الخطأ هو السبب المباشر والفعال في وقوع الضرر. إذا تدخلت قوة قاهرة أو خطأ من المتضرر نفسه، فقد تنقطع هذه العلاقة',
      fr: 'Juridiquement, l’erreur doit être la cause directe et effective du dommage. En cas de force majeure ou de faute de la personne concernée elle-même, cette relation pourra être interrompue.',
      en: 'Legally, the error must be the direct and effective cause of the damage. If force majeure intervenes or the fault of the affected person himself, this relationship may be interrupted'
    }
  },
  {
    id: '4',
    title: {
      ar: ' أساس التعويض',
      fr: 'Base de rémunération',
      en: 'Basis of compensation'
    },
    description: {
      ar: 'الهدف الأساسي لقانون الضرر هو جبر الضرر بالكامل، أي إعادة المتضرر إلى الحالة التي كان عليها قبل وقوع الخطأ. يتولى القاضي سلطة تقدير حجم التعويض بناءً على جسامة الضرر والظروف المحيطة.',
      fr: 'L’objectif principal du droit de la responsabilité délictuelle est d’accorder une réparation intégrale, c’est-à-dire de remettre la personne lésée dans l’état dans lequel elle se trouvait avant que le tort ne se produise. Le juge a le pouvoir d\'estimer le montant de l\'indemnisation en fonction de la gravité du dommage et des circonstances environnantes.',
      en: 'The primary goal of tort law is to make full reparation, that is, to restore the injured person to the state he or she was in before the wrong occurred. The judge has the authority to estimate the amount of compensation based on the severity of the damage and the surrounding circumstances.'
    }
  }
]
      },
      {
        id: 'cl-6',
        title: { ar: 'التعويضات والعلاجات', fr: 'Indemnisation/Recours', en: 'Compensation/Remedies' },
         videoUrl: 'https://www.youtube.com/watch?v=TY0pkVEBa6k',
        description: { ar: 'التعويض عن الخسائر.', fr: 'Compensation des pertes.', en: 'Compensation for losses.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'أنواع الأضرار التي يشملها التعويض',
      fr: 'Types de dommages couverts par l’indemnisation',
      en: 'Types of damages covered by compensation'
    },
    description: {
      ar: 'الخسارة المادية: تشمل كل نقص في الذمة المالية للمتضرر، مثل تكاليف العلاج، مصاريف الإصلاح، وفقدان الممتلكات أو قيمتها.الكسب الفائت: يشمل ما حرم منه المتضرر من أرباح أو منافع كان من المؤكد حصوله عليها لولا وقوع الفعل الضار، مثل التعطل عن العمل أو فقدان فرصة محققة.الضرر المعنوي: يُعوض فيه القاضي المتضرر عن الآلام النفسية، الجسدية، أو الأضرار الأدبية (مثل السمعة) التي لحقت به',
      fr: 'Perte matérielle : comprend toute diminution de la responsabilité financière de la personne blessée, telle que les frais de traitement, les frais de réparation et la perte de biens ou de leur valeur. Gains perdus : comprend ce dont la personne lésée a été privée en termes de bénéfices ou d\'avantages qu\'elle aurait certainement obtenus si l\'acte dommageable ne s\'était pas produit, comme le chômage ou la perte d\'une opportunité réelle. Dommage moral : dans lequel le juge indemnise la personne lésée pour la douleur psychologique ou physique, ou le préjudice moral (comme la réputation) qu\'elle a subi.',
      en: 'Material loss: includes any decrease in the financial liability of the injured person, such as treatment costs, repair expenses, and loss of property or its value. Lost profits: includes what the injured person was deprived of in terms of profits or benefits that he would have certainly obtained had the harmful act not occurred, such as unemployment or the loss of an actual opportunity. Moral damage: in which the judge compensates the injured person for the psychological or physical pain, or moral damage (such as reputation) that he suffered.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'طرق العلاج والتعويض',
      fr: 'Modalités de traitement et de compensation',
      en: 'Treatment and compensation methods'
    },
    description: {
      ar: 'التعويض العيني (إعادة الحالة إلى ما كانت عليه): وهو العلاج الأصلح، كإلزام المتسبب بإصلاح سيارة متضررة أو إعادة بناء عقار.التعويض النقدي: يُلجأ إليه عندما يتعذر التنفيذ العيني أو يطلبه المتضرر، حيث يحدد القاضي مبلغاً مالياً يتناسب حصرياً مع حجم الضرر.التعويض الإجمالي: تقدير مبلغ مالي شامل لجبر كافة الأضرار (المادية، المعنوية، وفوات الكسب) بناءً على تقارير الخبراء والمحاكم.',
      fr: 'Indemnisation en nature (rétablissement de la situation telle qu\'elle était) : Il s\'agit du traitement le plus approprié, comme par exemple obliger l\'auteur de l\'infraction à réparer une voiture endommagée ou à reconstruire une propriété. Indemnisation en espèces : On y a recours lorsque la mise en œuvre en nature n\'est pas possible ou demandée par la personne lésée, le juge déterminant un montant financier exclusivement proportionnel à l\'étendue du dommage. Indemnisation globale : Estimation d\'un montant financier global pour réparer tous les dommages (matériels, moraux et manque à gagner) sur la base des rapports des experts et des tribunaux.',
      en: 'Compensation in kind (restoring the situation to what it was): This is the most appropriate treatment, such as obligating the perpetrator to repair a damaged car or rebuild a property. Cash compensation: It is resorted to when implementation in kind is not possible or requested by the injured person, where the judge determines a financial amount that is exclusively proportional to the extent of the damage. Total compensation: Estimating a comprehensive financial amount to compensate for all damages (material, moral, and loss of earnings) based on the reports of experts and the courts.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'شروط استحقاق التعويض',
      fr: 'Conditions d’éligibilité à l’indemnisation',
      en: 'Conditions for eligibility for compensation'

    },
    description: {
      ar: 'لكي يحق للمتضرر المطالبة بالتعويض، يجب توفر ثلاثة أركان أساسية:الخطأ: فعل أو امتناع غير مشروع.الضرر: خسارة محققة وملموسة لحقت بالمضرور.العلاقة السببية: إثبات أن الضرر هو نتيجة مباشرة لذلك الخطأ',
      fr: 'Pour que la personne lésée puisse prétendre à une indemnisation, trois éléments fondamentaux doivent être présents : Erreur : un acte ou une omission illicite. Dommage : perte réelle et tangible subie par la personne lésée. Relation causale : prouver que le dommage est une conséquence directe de cette erreur.',
      en: 'In order for the injured person to be entitled to claim compensation, three basic elements must be present: Error: an unlawful act or omission. Damage: a real and tangible loss suffered by the injured party. Causal relationship: proving that the damage is a direct result of that error.'
    }
  },
  
]
      }
    ]
  },
  {
    id: 'social-law',
    title: {
      ar: 'القانون الاجتماعي',
      fr: 'Droit Social',
      en: 'Social Law'
    },
    description: {
      ar: 'استكشاف قانون العمل والضمان الاجتماعي وحقوق التوظيف.',
      fr: 'Exploration du droit du travail, de la sécurité sociale et des droits en matière d\'emploi.',
      en: 'Exploration of labor law, social security, and employment rights.'
    },
    instructor: 'Dr. Al Ailmi Ilham',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'sl-1',
        title: { ar: 'أساسيات قانون العمل', fr: 'Fondamentaux du Droit du Travail', en: 'Labor Law Fundamentals' },
         videoUrl: 'https://www.youtube.com/watch?v=060CyVD5I9U',
        description: { ar: 'القواعد الأساسية للعمل.', fr: 'Règles de base de l\'emploi.', en: 'Basic rules of employment.' },
       definitions: [
  {
    id: '1',
    title: {
      ar: 'عناصر عقد الشغل الأساسية',
      fr: 'Éléments de base d\'un contrat de travail',
      en: ' Basic elements of an employment contract'
    },
    description: {
      ar: 'لإثبات وجود علاقة شغل قانونية، يجب توفر العناصر التالية:أداء العمل: التزام الأجير بتقديم خدماته بشكل شخصي، طوعي، وتحت إشراف المشغل.الأجر: المقابل المادي الذي يلتزم المشغل بدفعه للأجير مقابل عمله.علاقة التبعية: خضوع الأجير لسلطة، مراقبة، وتوجيه المشغل في تنفيذ مهامه.',
      fr: 'Pour prouver l’existence d’une relation légale de travail, les éléments suivants doivent être présents : Performance au travail : L’engagement du salarié à fournir ses services personnellement, volontairement et sous la supervision de l’employeur. Salaire : Contrepartie matérielle que l\'employeur est tenu de verser au salarié en échange de son travail. Relation de subordination : Soumission du salarié à l’autorité, au contrôle et à la direction de l’employeur dans l’exécution de ses tâches.',
      en: 'To prove the existence of a legal employment relationship, the following elements must be present: Work performance: The employee’s commitment to provide his services personally, voluntarily, and under the supervision of the employer. Wage: The material consideration that the employer is obligated to pay to the employee in exchange for his work. Subordination relationship: The employee’s submission to the authority, control, and direction of the employer in carrying out his tasks.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' القواعد الأساسية وضوابط العمل',
      fr: 'Règles de base et contrôles du travail',
      en: 'Basic rules and work controls'
    },
    description: {
      ar: 'حرية العمل: لكل شخص الحق في اختيار عمله ومزاولة مهنته بحرية، مع حظر العمل القسري.تنظيم ساعات العمل: يحدد القانون الحد الأقصى لساعات العمل الأسبوعية (غالباً في حدود 44 ساعة)، مع استحقاق تعويضات إضافية في حال تجاوز هذه المدة.الأجور والحد الأدنى: يلتزم المشغل بدفع الأجر المتفق عليه، على ألا يقل بأي حال من الأحوال عن الحد الأدنى القانوني للأجور.فترة التجربة: تتيح للمشغل تقييم كفاءة الأجير وللأجير تقييم ظروف العمل، وتخضع لآجال قانونية محددة لا يمكن تجاوزها ويُمنع تجديدها إلا في حالات نادرة.',
      fr: 'Liberté de travail : Toute personne a le droit de choisir librement son travail et d\'exercer sa profession, avec l\'interdiction du travail forcé. Réglementation du temps de travail : La loi précise la durée hebdomadaire maximale du travail (souvent dans la limite de 44 heures), avec droit à une indemnité complémentaire en cas de dépassement de cette durée. Salaires et minimums : L\'employeur est tenu de payer le salaire convenu, à condition qu\'il ne soit en aucun cas inférieur au salaire minimum légal. Période probatoire : permet à l’employeur d’évaluer les compétences du salarié et au salarié d’évaluer les conditions de travail, et est soumise à des délais légaux spécifiques qui ne peuvent être dépassés et dont le renouvellement est interdit sauf dans de rares cas.',
      en: 'Freedom of work: Every person has the right to freely choose his work and practice his profession, with the prohibition of forced labor. Regulation of working hours: The law specifies the maximum weekly working hours (often within 44 hours), with the entitlement to additional compensation in the event of exceeding this period. Wages and minimums: The employer is obligated to pay the agreed-upon wage, provided that in no case it is less than the legal minimum wage. Probation period: allows the employer to evaluate the employee’s competence and the employee to evaluate the working conditions, and is subject to specific legal deadlines that cannot be exceeded and are prohibited from being renewed except in Rare cases.'
    }
  },
  {
    id: '3',
    title: {
      ar: ' الحقوق الأساسية للأجير',
      fr: 'Droits fondamentaux du salarié',
      en: 'Basic rights of the employee'
    },
    description: {
      ar: 'الحق في الراحة والإجازات: يستفيد الأجير من أيام راحة أسبوعية، إجازات سنوية مدفوعة الأجر، بالإضافة إلى إجازات استثنائية (الزواج، الولادة، وغيرها).الحماية الاجتماعية: إلزامية تسجيل الأجراء في أنظمة الضمان الاجتماعي للاستفادة من التغطية الصحية، تعويضات العائلة، ومعاشات التقاعد.الحرية النقابية والإضراب: تكفل القوانين حق العمال في الانتماء للنقابات والمشاركة في الإضراب للدفاع عن حقوقهم وفق ضوابط قانونية.',
      fr: 'Le droit au repos et aux vacances : Le salarié bénéficie de jours de repos hebdomadaires, de congés annuels payés, en plus de congés exceptionnels (mariage, accouchement…). Protection sociale : Il est obligatoire pour les travailleurs de s\'inscrire aux systèmes de sécurité sociale pour bénéficier d\'une couverture maladie, d\'une indemnisation familiale et d\'une pension de retraite. Liberté d\'association et grèves : Les lois garantissent le droit des travailleurs d\'adhérer à des syndicats et de participer à des grèves pour défendre leurs droits conformément aux contrôles légaux.',
      en: 'The right to rest and vacations: The employee benefits from weekly rest days, paid annual vacations, in addition to exceptional leaves (marriage, childbirth, etc.). Social protection: It is mandatory for workers to register in social security systems to benefit from health coverage, family compensation, and retirement pensions. Freedom of association and strikes: Laws guarantee the right of workers to belong to unions and participate in strikes to defend their rights in accordance with legal controls.'
    }
  },
  
]
      },
      {
        id: 'sl-2',
        title: { ar: 'عقود التوظيف', fr: 'Contrats de Travail', en: 'Employment Contracts' },
         videoUrl: 'https://www.youtube.com/watch?v=ao1xRfjVGPU',
        description: { ar: 'صياغة وإنهاء العقود.', fr: 'Formation et rupture des contrats.', en: 'Drafting and termination of contracts.' },
       definitions: [
  {
    id: '1',
    title: {
      ar: 'صياغة عقد الشغل',
      fr: 'Rédaction du contrat de travail',
      en: 'Drafting the employment contract'
    },
    description: {
      ar: 'الأصل والاستثناء: الأصل في عقود الشغل هو أنها تبرم لمدة غير محددة. أما العقود محددة المدة، فلا يمكن إبرامها إلا في حالات استثنائية يحددها القانون (كإنجاز عمل غير معتاد، أو التعويض المؤقت لأجير آخر).فترة التجربة: يمكن تضمين شرط فترة التجربة، والتي يحددها القانون بمدد قصوى (تختلف حسب الفئة المهنية كالأطر والعمال)، ولا يمكن تجديدها سوى مرة واحدة.البيانات الإلزامية: يجب أن يتضمن العقد بيانات دقيقة لتفادي أي نزاعات قانونية، مثل:هوية الطرفين ومكان العمل.طبيعة العمل والأجر.رقم التسجيل في الضمان الاجتماعي.مدة الإشعار (Préavis) المطلوبة عند الإنهاء.البنود الخاصة: يمكن صياغة بنود حساسة مثل: شرط عدم المنافسة بعد انتهاء العقد، شرط السرية، وفترة التنقل.',
      fr: 'Principe et exception : Le principe des contrats de travail est qu\'ils sont conclus pour une durée indéterminée. Quant aux contrats à durée déterminée, ils ne peuvent être conclus que dans des cas exceptionnels prévus par la loi (comme l\'exécution d\'un travail inhabituel, ou l\'indemnisation temporaire d\'un autre salarié). Période d\'essai : On peut inclure la condition de période d\'essai, que la loi précise pour des durées maximales (qui varient selon la catégorie professionnelle comme les cadres et les ouvriers), et elle ne peut être renouvelée qu\'une seule fois. Données obligatoires : Le contrat doit comporter des données précises pour éviter tout litige juridique, telles que : l\'identité des deux parties et le lieu de travail. La nature du travail et le salaire. Le numéro d’immatriculation à la sécurité sociale. Le délai de préavis requis (Préavis). À la résiliation. Clauses particulières : Des clauses sensibles peuvent être formulées telles que : une clause de non-concurrence après la fin du contrat, une clause de confidentialité et une période de mobilité.',
      en: 'Principle and exception: The principle in employment contracts is that they are concluded for an indefinite period. As for fixed-term contracts, they can only be concluded in exceptional cases specified by law (such as performing unusual work, or temporary compensation for another employee). Probation period: The condition of the trial period can be included, which the law specifies for maximum periods (which vary according to the professional category such as managers and workers), and it can only be renewed once. Mandatory data: The contract must include accurate data to avoid any legal disputes, such as: the identity of the two parties and the place of work. The nature of the work and the wage. The social security registration number. The required period of notice (Préavis). Upon termination. Special clauses: Sensitive clauses can be formulated such as: a non-compete clause after the end of the contract, a confidentiality clause, and a mobility period.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'إنهاء عقد الشغل',
      fr: 'Résiliation du contrat de travail',
      en: 'Termination of the employment contract'
    },
    description: {
      ar: 'تختلف أشكال وطرق إنهاء العقد بناءً على نوعه وإرادة الأطراف:1. الإنهاء خلال فترة التجربة:يمكن لأي من الطرفين إنهاء العقد قبل انقضاء فترة التجربة دون تعويض، شرط إعلام الطرف الآخر بمدة إشعار قانونية (تكون غالباً 15 يوماً).2. إنهاء عقد محدد المدة:ينتهي العقد بقوة القانون بانتهاء مدته أو إنجاز العمل المتفق عليه. ولا يجوز إنهاؤه قبل وقته إلا في ثلاث حالات:التراضي الصريح بين الطرفين.ارتكاب خطأ جسيم من أحد الطرفين.القوة القاهرة.3. إنهاء عقد غير محدد المدة:باتفاق الطرفين: يمكن إنهاء العقد بالتراضي كتابياً.بالإرادة المنفردة (الاستقالة أو الفصل):الاستقالة: يحق للأجير المغادرة بشرط احترام أجل الإخطار.الفصل التأديبي: يخضع لإجراءات صارمة (مثل الاستماع للأجير، توجيه استفسارات، وتسليم رسائل الفصل)، وإذا لم تتوفر الأسباب المبررة، يعتبر الفصل تعسفياً.',
      fr: 'Les formes et modalités de résiliation du contrat varient selon sa nature et la volonté des parties :1. Résiliation pendant la période d\'essai : Chacune des parties peut résilier le contrat avant la fin de la période d\'essai sans indemnité, à condition que l\'autre partie soit informée d\'un délai de préavis légal (généralement 15 jours).2. Résiliation d\'un contrat à durée déterminée : Le contrat prend fin de plein droit à la fin de sa durée ou à l\'achèvement des travaux convenus. Il ne peut y être mis fin prématurément que dans trois cas : consentement mutuel clair entre les deux parties. Une grave erreur commise par l\'une des parties. Force majeure. 3. Résiliation d\'un contrat à durée indéterminée : Par accord des deux parties : Le contrat peut être résilié d\'un commun accord par écrit. Par volonté unilatérale (démission ou licenciement) : Démission : Le salarié a droit au congé à condition de respecter le délai de préavis. Licenciement disciplinaire : soumis à des procédures strictes (telles que l\'écoute du salarié, l\'orientation des enquêtes et la remise des lettres de licenciement).',
      en: 'The forms and methods of contract termination vary depending on its type and the parties wishes: 1. Termination during the probationary period: Either party may terminate the contract before the end of the probationary period without compensation, provided they notify the other party of the legally mandated notice period (usually 15 days). 2. Termination of a fixed-term contract: The contract terminates automatically upon the expiry of its term or the completion of the agreed-upon work. It may only be terminated before its expiry in three cases: express mutual consent between the parties; gross misconduct by either party; or force majeure. 3. Termination of an open-ended contract: By mutual agreement: The contract can be terminated by written consent. By unilateral decision (resignation or dismissal): Resignation: The employee has the right to leave, provided they respect the notice period. Disciplinary dismissal: Subject to strict procedures (such as hearing the employee, questioning them, and delivering dismissal letters).'
    }
  },
  {
    id: '3',
    title: {
      ar: 'الحقوق والتعويضات عند الإنهاء',
      fr: 'Droits et recours en cas de résiliation',
      en: 'Rights and remedies upon termination'
    },
    description: {
      ar: 'في حالات إنهاء العقد بشكل عام، وخاصة الفصل، يستحق الأجير مكافأة نهاية الخدمة، بالإضافة إلى الأجر عن فترة الإشعار والإجازات السنوية غير المستهلكة. وفي حالة الفصل التعسفي، يحق للأجير المطالبة بالتعويض عن الضرر والتعويض عن الفصل أمام المحاكم المختصة.',
      fr: 'En cas de rupture de contrat en général, notamment de licenciement, le salarié a droit à une indemnité de fin de service, en plus de l\'indemnité du délai de préavis et des congés annuels non consommés. En cas de licenciement abusif, le salarié a le droit de réclamer une indemnisation du préjudice et une indemnité de licenciement devant les tribunaux compétents.',
      en: 'In cases of contract termination in general, especially dismissal, the employee is entitled to an end-of-service gratuity, in addition to the pay for the notice period and unconsumed annual leave. In the event of unfair dismissal, the employee has the right to claim compensation for damage and compensation for dismissal before the competent courts.'
    }
  },
 
]
      },
      {
        id: 'sl-3',
        title: { ar: 'ظروف العمل والسلامة', fr: 'Conditions/Sécurité au Travail', en: 'Working Conditions/Safety' },
        videoUrl: '',
        description: { ar: 'الصحة المهنية والامتثال.', fr: 'Santé et conformité au travail.', en: 'Occupational health and compliance.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'مسؤوليات صاحب العمل',
      fr: 'Responsabilités de l\'employeur',
      en: 'Employer responsibilities'
    },
    description: {
      ar: 'بيئة العمل الآمنة: توفير أماكن عمل تستوفي شروط النظافة، التهوية، والإضاءة الكافية.معدات الحماية: تزويد الأجراء بمعدات الحماية الفردية (PPE) مجاناً وتدريبهم على استخدامها.الوقاية من المخاطر: تقييم المخاطر المهنية بصفة مستمرة ووضع إرشادات السلامة بلغة يفهمها العمال.',
      fr: 'Environnement de travail sûr : Offrir des lieux de travail qui répondent aux conditions de propreté, de ventilation et d\'éclairage adéquat. Équipements de protection : Fournir gratuitement aux travailleurs des équipements de protection individuelle (EPI) et les former à leur utilisation. Prévention des risques : évaluer en permanence les risques professionnels et élaborer des consignes de sécurité dans une langue que les travailleurs comprennent.',
      en: 'Safe work environment: Providing workplaces that meet the conditions of cleanliness, ventilation, and adequate lighting. Protective equipment: Providing workers with personal protective equipment (PPE) free of charge and training them to use it. Risk prevention: Continuously assessing occupational risks and developing safety instructions in a language that workers understand.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'التزامات العامل (الأجير)',
      fr: 'Obligations du travailleur (employé)',
      en: 'Obligations of the worker (employee)'
    },
    description: {
      ar: 'استخدام معدات الوقاية: يُلزم القانون الأجراء بارتداء معدات الحماية والالتزام بتعليمات السلامة وعدم تعريض أنفسهم أو غيرهم للخطر.التبليغ عن الأعطال: الإبلاغ الفوري عن أي عيوب أو أخطار في الآلات والمعدات لحماية سلامة الجميع',
      fr: 'Utilisation d\'équipements de protection : La loi impose aux salariés de porter des équipements de protection, de respecter les consignes de sécurité et de ne pas s\'exposer ou exposer autrui à un danger. Signaler les dysfonctionnements : signaler immédiatement tout défaut ou danger dans les machines et équipements afin de protéger la sécurité de tous.',
      en: 'Use of protective equipment: The law requires employees to wear protective equipment, adhere to safety instructions, and not expose themselves or others to danger. Report malfunctions: Immediately report any defects or dangers in machinery and equipment to protect everyone’s safety.'
    }
  },
  {
    id: '3',
    title: {
      ar: ' لجان السلامة وطب الشغل',
      fr: 'Comités de sécurité et de médecine du travail',
      en: 'Safety and occupational medicine committees'
    },
    description: {
      ar: 'اللجان المشتركة: إلزامية تشكيل "لجان السلامة وحفظ الصحة" داخل المنشآت الكبرى لتقييم المخاطر واقتراح الحلول.الرعاية الطبية: توفير خدمات طب الشغل لإجراء الفحوصات الطبية الأولية والدورية، وتتبع الأمراض المهنية.',
      fr: 'Comités paritaires : Il est obligatoire de former des « comités de sécurité et de santé » au sein des grands établissements pour évaluer les risques et proposer des solutions. Soins médicaux : Fournir des services de médecine du travail pour effectuer des examens médicaux initiaux et périodiques et suivre les maladies professionnelles.',
      en: 'Joint committees: It is mandatory to form “safety and health committees” within major establishments to assess risks and suggest solutions. Medical care: Providing occupational medicine services to conduct initial and periodic medical examinations, and track occupational diseases.'
    }
  },
  {
    id: '4',
    title: {
      ar: ' التفتيش والامتثال القانوني',
      fr: 'Inspection et conformité légale',
      en: 'Inspection and legal compliance'
    },
    description: {
      ar: 'تفتيش العمل: تتولى أجهزة تفتيش العمل الرسمية مراقبة مدى التزام المقاولات بالمعايير.العقوبات والجزاءات: فرض عقوبات تتنوع بين الغرامات المالية والإغلاق أو الحبس في حالات الإهمال الجسيم الذي يهدد حياة العمال.الاتفاقيات الدولية: الالتزام باتفاقيات منظمة العمل الدولية (ILO) كالاتفاقية رقم 155 الخاصة بالصحة والسلامة المهنية.',
      fr: 'Inspection du travail : les agences officielles d’inspection du travail contrôlent dans quelle mesure les entreprises respectent les normes. Pénalités et sanctions : Imposer des sanctions qui varient d\'amendes financières à la fermeture ou à l\'emprisonnement en cas de négligence grave mettant en danger la vie des travailleurs. Accords internationaux : Adhésion aux conventions de l\'Organisation internationale du travail (OIT), telles que la Convention n° 155 sur la santé et la sécurité au travail.',
      en: 'Labor inspection: Official labor inspection agencies monitor the extent to which companies adhere to standards. Penalties and sanctions: Imposing penalties that vary from financial fines to closure or imprisonment in cases of gross negligence that threatens the lives of workers. International agreements: Adherence to International Labor Organization (ILO) conventions, such as Convention No. 155 on occupational health and safety.'
    }
  }
]
      },
      {
        id: 'sl-4',
        title: { ar: 'الضمان الاجتماعي والفوائد', fr: 'Sécurité Sociale/Avantages', en: 'Social Security/Benefits' },
         videoUrl: '',
        description: { ar: 'شبكات الأمان الاجتماعي.', fr: 'Filets de sécurité sociale.', en: 'Social safety nets.' },
      definitions: [
  {
    id: '1',
    title: {
      ar: 'القانون الاجتماعي وعلاقات العمل',
      fr: 'Droit social et relations du travail',
      en: 'Social law and labor relations'
    },
    description: {
      ar: 'يهتم بتنظيم العلاقات بين المشغلين (أرباب العمل) والأجراء.عقد الشغل: يحدد حقوق وواجبات الطرفين (الأجر، ساعات العمل، الإجازات).قواعد الصحة والسلامة: إلزام أرباب العمل بتوفير بيئة عمل آمنة لحماية العمال من الأخطار المهنية.التسوية والنزاعات: مساطر قانونية لحل الخلافات الفردية والجماعية في الشغل.',
      fr: 'Il s\'agit de réglementer les relations entre les employeurs (employeurs) et les salariés. Contrat de travail : Il précise les droits et devoirs des deux parties (salaire, durée du travail, vacances). Règles de santé et de sécurité : Obliger les employeurs à fournir un environnement de travail sûr pour protéger les travailleurs des risques professionnels. Règlement et litiges : Procédures judiciaires de résolution des litiges individuels et collectifs au travail.',
      en: 'It is concerned with regulating relations between employers (employers) and employees. Employment contract: It specifies the rights and duties of both parties (wage, working hours, vacations). Health and safety rules: Obligating employers to provide a safe work environment to protect workers from occupational hazards. Settlement and disputes: Legal procedures for resolving individual and group disputes at work.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'الضمان الاجتماعي والفوائد',
      fr: 'Sécurité sociale et prestations',
      en: 'Social Security and benefits'
    },
    description: {
      ar: 'نظام تأميني تكافلي يهدف إلى حماية العمال ضد فقدان الدخل نتيجة لأسباب صحية أو مهنية أو اجتماعية، ويشمل:التعويضات العائلية: مخصصات مالية شهرية لدعم الأسر وتكاليف تمدرس الأطفال.التأمين الإجباري عن المرض (AMO): يغطي جزءاً هاماً من مصاريف العلاج، الأدوية، والاستشفاء.معاشات التقاعد والشيخوخة: تعويضات دورية تُصرف للمؤمن لهم عند بلوغ سن التقاعد.تعويضات قصيرة المدى: تعويضات يومية عن فترات العجز البدني المؤقت (المرض أو حوادث الشغل) وإجازات الأمومة.',
      fr: 'Système d\'assurance mutuelle qui vise à protéger les travailleurs contre la perte de revenus pour des raisons de santé, professionnelles ou sociales. Il comprend : Compensation familiale : allocations financières mensuelles pour soutenir les familles et les frais de scolarité des enfants. L\'assurance maladie obligatoire (AMO) : couvre une part importante des frais de soins, de médicaments et d\'hospitalisation. Pensions de retraite et de vieillesse : indemnité périodique versée à l\'assuré dès qu\'il atteint l\'âge de la retraite. Indemnisation de courte durée : indemnisation journalière des périodes d\'incapacité physique temporaire (maladie ou accident du travail) et des vacances. Maternité.',
      en: 'A mutual insurance system that aims to protect workers against loss of income as a result of health, professional, or social reasons. It includes: Family compensation: monthly financial allocations to support families and children’s schooling costs. Compulsory sickness insurance (AMO): covers a significant portion of treatment, medication, and hospitalization expenses. Retirement and old-age pensions: periodic compensation paid to the insured upon reaching retirement age. Short-term compensation: daily compensation for periods of temporary physical disability (illness or work accidents) and vacations. Motherhood.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'شبكات الأمان الاجتماعي',
      fr: 'Filets de sécurité sociale',
      en: 'Social safety nets'
    },
    description: {
      ar: 'برامج وبروتوكولات حكومية مؤسسية غير قائمة بالضرورة على مساهمات سابقة، بل تعتمد على التضامن الوطني لحماية الفئات المعوزة والفقيرة، وتتضمن:الدعم المباشر: تحويلات مالية للأسر المستهدفة بناءً على معايير دقيقة.برامج المساعدة الطبية: إعفاء الفئات الهشة من تكاليف الخدمات الصحية والمستشفيات العامة.مؤسسات الرعاية الاجتماعية: برامج دعم ومواكبة الأشخاص في وضعية إعاقة والمسنين وضحايا العنف.',
      fr: 'Les programmes et protocoles gouvernementaux institutionnels qui ne sont pas nécessairement basés sur des contributions antérieures, mais s\'appuient plutôt sur la solidarité nationale pour protéger les groupes nécessiteux et pauvres, et comprennent : Un soutien direct : des transferts financiers vers des familles ciblées sur la base de critères précis. Programmes d\'assistance médicale : exempter les groupes vulnérables des coûts des services de santé et des hôpitaux publics. Institutions sociales : programmes de soutien et d\'accompagnement des personnes handicapées, des personnes âgées et des victimes de violences.',
      en: 'Institutional government programs and protocols that are not necessarily based on previous contributions, but rather rely on national solidarity to protect needy and poor groups, and include: Direct support: financial transfers to targeted families based on precise criteria. Medical assistance programs: exempting vulnerable groups from the costs of health services and public hospitals. Social care institutions: programs to support and accompany people with disabilities, the elderly, and victims of violence.'
    }
  },
 
]
      },
      {
        id: 'sl-5',
        title: { ar: 'حقوق العمل الجماعية', fr: 'Droits Collectifs', en: 'Collective Labor Rights' },
         videoUrl: '',
        description: { ar: 'النقابات والمفاوضة الجماعية.', fr: 'Syndicats et négociations.', en: 'Unions and collective bargaining.' },
       definitions: [
  {
    id: '1',
    title: {
      ar: 'الحق النقابي والتمثيلية',
      fr: 'Droits syndicaux et représentation',
      en: 'Trade union rights and representation'
    },
    description: {
      ar: 'حرية التأسيس والانضمام: يكفل القانون (مثل مدونة الشغل في المغرب وقوانين العمل العربية) لكل شخص الحق في تأسيس أو الانضمام إلى المنظمات النقابية بكامل الحرية.الحماية من التمييز: يُحظر تماماً إنهاء عقد الشغل، أو اتخاذ تدابير تأديبية، أو التمييز في الأجور والترقية بناءً على الانتماء أو النشاط النقابي.التمثيلية النقابية: تكتسب النقابات حق تمثيل العمال والتفاوض بناءً على نتائج الانتخابات المهنية، مما يخولها الدفاع عن مصالح الأجراء الجماعية.',
      fr: 'Liberté de création et d\'adhésion : La loi (telle que le Code du travail marocain et les lois arabes du travail) garantit à toute personne le droit de créer ou d\'adhérer à des organisations syndicales en toute liberté. Protection contre la discrimination : La résiliation du contrat de travail, la prise de mesures disciplinaires ou la discrimination en matière de salaire et de promotion fondée sur l\'affiliation ou l\'activité syndicale sont strictement interdites. Représentation syndicale : Les syndicats obtiennent le droit de représenter les travailleurs et de négocier sur la base des résultats des élections professionnelles, ce qui leur permet de défendre les intérêts collectifs des salariés.',
      en: 'Freedom to establish and join: The law (such as the Moroccan Labor Code and Arab labor laws) guarantees every person the right to establish or join trade union organizations with complete freedom. Protection from discrimination: Termination of the employment contract, taking disciplinary measures, or discrimination in wages and promotion based on union affiliation or activity is strictly prohibited. Trade union representation: Unions gain the right to represent workers and negotiate based on the results of professional elections, which enables them to defend the collective interests of employees.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' المفاوضة الجماعية',
      fr: 'Négociation collective',
      en: 'Collective bargaining'
    },
    description: {
      ar: 'تعريفها: هي حوار ومناقشات رسمية تجرى بين ممثلي المنظمات النقابية (أو العمال) وممثلي أصحاب العمل (أو منظماتهم).أهدافها:تحسين شروط وظروف العمل (الأجور، ساعات العمل، الإجازات).وضع برامج للتدريب المهني والترقية الاجتماعية.تسوية النزاعات المهنية ودياً.',
      fr: 'Sa définition : Il s\'agit d\'un dialogue et d\'échanges formels menés entre des représentants d\'organisations syndicales (ou de travailleurs) et des représentants d\'employeurs (ou de leurs organisations). Ses objectifs : Améliorer les conditions de travail (salaires, horaires de travail, vacances). Établir des programmes de formation professionnelle et de promotion sociale. Règlement amiable des conflits professionnels.',
      en: 'Its definition: It is formal dialogue and discussions conducted between representatives of trade union organizations (or workers) and representatives of employers (or their organizations). Its objectives: Improving the terms and conditions of work (wages, working hours, vacations). Establishing programs for vocational training and social promotion. Settlement of professional disputes amicably.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'اتفاقيات الشغل الجماعية',
      fr: 'Conventions collectives de travail',
      en: 'Collective labor agreements'
    },
    description: {
      ar: 'النتائج المباشرة للمفاوضة: تُتوج المفاوضة الجماعية بإبرام اتفاقية شغل جماعية؛ وهي عقد مكتوب يحدد القواعد التي تحكم علاقات العمل.الطبيعة الإلزامية: بمجرد إبرام الاتفاقية وإيداعها لدى الجهات المختصة (مثل مفتشية الشغل)، تصبح ملزمة لجميع المشغلين والأجراء المعنيين بها.',
      fr: 'Résultats directs de la négociation : La négociation collective aboutit à la conclusion d\'une convention collective de travail ; Il s\'agit d\'un contrat écrit qui précise les règles régissant les relations de travail. Caractère obligatoire : Une fois l\’accord conclu et déposé auprès des autorités compétentes (telles que l\’inspection du travail), il devient contraignant pour tous les employeurs et salariés concernés.',
      en: 'Direct results of bargaining: Collective bargaining culminates in the conclusion of a collective labor agreement; It is a written contract that specifies the rules governing labor relations. Mandatory nature: Once the agreement is concluded and deposited with the competent authorities (such as the labor inspectorate), it becomes binding on all employers and employees concerned with it.'
    }
  },
  {
    id: '4',
    title: {
      ar: ' تدبير النزاعات الجماعية',
      fr: 'Gestion des conflits de groupe',
      en: 'Managing group conflicts'
    },
    description: {
      ar: 'التصالح والوساطة: في حال حدوث نزاع جماعي، يُلزم القانون الأطراف باللجوء إلى الوسائل السلمية كالمصالحة أمام مفتش الشغل أو اللجان الإقليمية/الوطنية للبحث والمصالحة.حق الإضراب: يُعد الإضراب الملاذ الأخير والورقة الأقوى للعمال في إطار حقوق العمل الجماعية عند فشل المفاوضة الجماعية، ويكون ممارساً وفقاً لضوابط قانونية ودستورية دقيقة.',
      fr: 'Réconciliation et médiation : En cas de conflit collectif, la loi oblige les parties à recourir à des moyens pacifiques tels que la réconciliation devant l\'inspecteur du travail ou les comités régionaux/nationaux de recherche et de réconciliation. Le droit de grève : La grève est considérée comme le dernier recours et la carte la plus puissante pour les travailleurs dans le cadre des droits collectifs du travail lorsque la négociation collective échoue, et elle est exercée conformément à des contrôles juridiques et constitutionnels précis.',
      en: 'Reconciliation and mediation: In the event of a collective dispute, the law obligates the parties to resort to peaceful means such as reconciliation before the labor inspector or regional/national committees for research and reconciliation. The right to strike: Strike is considered the last resort and the strongest card for workers within the framework of collective labor rights when collective bargaining fails, and it is exercised in accordance with precise legal and constitutional controls.'
    }
  }
]
      },
      {
        id: 'sl-6',
        title: { ar: 'تسوية النزاعات', fr: 'Résolution des Conflits', en: 'Dispute Resolution' },
         videoUrl: '',
        description: { ar: 'حل الخلافات في مكان العمل.', fr: 'Résolution des litiges au travail.', en: 'Resolving workplace conflicts.' },
      definitions: [
  {
    id: '1',
    title: {
      ar: 'الحلول الودية الداخلية (التفاوض المباشر)',
      fr: 'Solutions amicales internes (négociation directe)',
      en: 'Internal friendly solutions (direct negotiation)'
    },
    description: {
      ar: 'التواصل المباشر: عقد لقاءات هادئة لتشخيص المشكلة بوضوح.لجان المصالحة الداخلية: تفعيل دور الموارد البشرية أو اللجان المشتركة داخل المؤسسة قبل التصعيد.',
      fr: 'Communication directe : tenir des réunions calmes pour diagnostiquer clairement le problème. Comités de réconciliation internes : activer le rôle des ressources humaines ou des comités paritaires au sein de l\'institution avant l\'escalade.',
      en: 'Direct communication: holding calm meetings to clearly diagnose the problem. Internal reconciliation committees: activating the role of human resources or joint committees within the institution before escalation.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' الوساطة الإدارية (مفتشية الشغل)',
      fr: 'Médiation administrative (inspection du travail)',
      en: 'Administrative mediation (labor inspectorate)'
    },
    description: {
      ar: 'في حال فشل الحل الداخلي، يتدخل جهاز تفتيش الشغل كآلية قانونية ومحايدة لتقريب وجهات النظر:مسطرة الصلح التمهيدي: استدعاء الطرفين (الأجير والمشغل) ومحاولة إبرام محضر صلح يوثق التنازلات والتعويضات.',
      fr: 'Si la solution interne échoue, l\'Inspection du travail intervient comme mécanisme légal et neutre pour rapprocher les points de vue : Procédure de réconciliation préalable : convoquer les deux parties (le salarié et l\'employeur) et tenter de conclure un rapport de réconciliation documentant les concessions et les compensations.',
      en: 'If the internal solution fails, the Labor Inspection Agency intervenes as a legal and neutral mechanism to bring points of view closer together: Preliminary reconciliation procedure: summoning both parties (the employee and the employer) and trying to conclude a reconciliation report documenting the concessions and compensation.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'التسوية الخارجية (الوسائل البديلة)',
      fr: 'Règlement externe (moyens alternatifs)',
      en: 'External settlement (alternative means)'
    },
    description: {
      ar: 'التصالح والوساطة: اللجان الإقليمية للبحث والمصالحة والتي تهدف للتوصل إلى اتفاق.التحكيم: اللجوء إلى محكّم يتفق عليه الطرفان لحل النزاع وإصدار قرار ملزم.',
      fr: 'Réconciliation et médiation : Comités régionaux de recherche et de réconciliation qui visent à parvenir à un accord. Arbitrage : Recours à un arbitre convenu par les deux parties pour résoudre le différend et rendre une décision exécutoire.',
      en: 'Reconciliation and mediation: Regional research and reconciliation committees that aim to reach an agreement. Arbitration: Resorting to an arbitrator agreed upon by both parties to resolve the dispute and issue a binding decision.'
    }
  },
  {
    id: '4',
    title: {
      ar: 'القضاء الاجتماعي',
      fr: 'Justice sociale',
      en: 'Social justice'
    },
    description: {
      ar: 'القضاء الاجتماعيالملاذ الأخير عندما تتعذر الحلول الودية والتصالحية، حيث تبت المحاكم المختصة في النزاعات الفردية أو الجماعية استناداً إلى مدونة الشغل',
      fr: 'La justice sociale est le dernier recours lorsque les solutions amiables et conciliantes ne sont pas possibles, car les tribunaux compétents tranchent les conflits individuels ou collectifs sur la base du Code du travail.',
      en: 'Social justice is the last resort when amicable and conciliatory solutions are not possible, as the competent courts decide individual or collective disputes based on the Labor Code.'
    }
  }
]
      }
    ]
  },
  {
    id: 'public-finance',
    title: {
      ar: 'المالية العامة',
      fr: 'Finances Publiques',
      en: 'Public Finance'
    },
    description: {
      ar: 'دراسة ميزانية الحكومة والضرائب والنفقات العامة.',
      fr: 'Étude du budget de l\'État, de la fiscalité et des dépenses publiques.',
      en: 'Study of government budgeting, taxation, and public expenditure.'
    },
    instructor: 'Prof. Al Haska Hicham',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    lessons: [
      {
        id: 'pf-1',
        title: { ar: 'الميزانية والسياسة المالية', fr: 'Budget/Politique Fiscale', en: 'Budget/Fiscal Policy' },
        videoUrl: 'https://www.youtube.com/watch?v=xZzolXCYqsY',
        description: { ar: 'إدارة الاقتصاد الوطني.', fr: 'Gestion de l\'économie nationale.', en: 'Managing the national economy.' },
      definitions: [
  {
    id: '1',
    title: {
      ar: 'الميزانية العامة (خطة الإدارة الاقتصادية)',
      fr: 'Budget général (plan de gestion économique)',
      en: 'General budget (economic management plan)'
    },
    description: {
      ar: 'التعريف: هي وثيقة تقديرية تشمل توقعات الإيرادات والنفقات العامة للدولة خلال سنة مالية مقبلة.الأهمية الاقتصادية: تعمل كأداة لتوجيه الموارد نحو القطاعات الحيوية، وتعكس أولويات الدولة التنموية والاجتماعية.المبادئ الأساسية: تخضع لقواعد صارمة مثل السنوية، شمولية الميزانية، وتوازن الإيرادات والنفقات.',
      fr: 'Définition : Il s’agit d’un document estimé qui comprend les attentes concernant les recettes et dépenses publiques de l’État au cours d’un exercice financier futur. Importance économique : il fonctionne comme un outil permettant d’orienter les ressources vers des secteurs vitaux et reflète les priorités de développement et sociales de l’État. Principes de base : Il est soumis à des règles strictes telles que le budget annuel global et l\'équilibre des recettes et des dépenses.',
      en: 'Definition: It is an estimated document that includes expectations of the state’s public revenues and expenditures during a future fiscal year. Economic importance: It serves as a tool for directing resources towards vital sectors, and reflects the state’s developmental and social priorities. Basic principles: It is subject to strict rules such as annual, budget comprehensiveness, and the balance of revenues and expenditures.'
    }
  },
  {
    id: '2',
    title: {
      ar: ' السياسة المالية (محرك الاقتصاد الكلي)',
      fr: 'Politique budgétaire (moteur macroéconomique)',
      en: 'Fiscal policy (macroeconomic driver)'
    },
    description: {
      ar: 'تُقسم السياسة المالية إلى مسارين رئيسيين تستخدمهما الدولة للتأثير على الاقتصاد:السياسة التوسعية: زيادة الإنفاق العام (مثل الاستثمار في البنية التحتية) وخفض الضرائب، تُستخدم لتحفيز الاقتصاد في أوقات الركود.السياسة الانكماشية: زيادة الضرائب وخفض الإنفاق العام، وتُطبق للحد من الطلب الكلي ومعالجة الأزمات التضخمية.',
      fr: 'La politique budgétaire est divisée en deux voies principales que l\'État utilise pour influencer l\'économie : Politique expansionniste : augmentation des dépenses publiques (telles que les investissements dans les infrastructures) et réduction des impôts, utilisées pour stimuler l\'économie en période de récession. Politique de contraction : augmentation des impôts et réduction des dépenses publiques, appliquée pour réduire la demande globale et faire face aux crises inflationnistes.',
      en: 'Fiscal policy is divided into two main paths that the state uses to influence the economy: Expansionary policy: increasing public spending (such as investment in infrastructure) and reducing taxes, used to stimulate the economy in times of recession. Contractionary policy: increasing taxes and reducing public spending, applied to reduce aggregate demand and address inflationary crises.'
    }
  },
  {
    id: '3',
    title: {
      ar: ' أدوات إدارة الاقتصاد الوطني',
      fr: 'Outils de gestion de l\'économie nationale',
      en: 'Tools for managing the national economy'
    },
    description: {
      ar: 'تستخدم الحكومة حزمة من الأدوات لتوجيه المال العام:الإيرادات العامة: مصادر التمويل وتشمل الضرائب، الرسوم، وعوائد المؤسسات الحكومية.النفقات العامة: الأموال التي تصرفها الدولة لتسيير المرافق العامة (كالصحة، التعليم، والدفاع) ودعم الاستثمار.الدين العام: تلجأ إليه الدولة للاقتراض الداخلي أو الخارجي عند حدوث عجز في الميزانية لتمويل المشاريع الكبرى.',
      fr: 'Le gouvernement utilise un ensemble d\'outils pour diriger l\'argent public : Revenus publics : sources de financement qui comprennent les taxes, les frais et les revenus des institutions gouvernementales. Dépenses publiques : argent dépensé par l\'État pour gérer les équipements publics (tels que la santé, l\éducation et la défense) et pour soutenir les investissements. Dette publique : L\'État a recours à l\'emprunt interne ou externe lorsqu\'un déficit budgétaire apparaît pour financer de grands projets.',
      en: 'The government uses a set of tools to direct public money: Public revenues: Sources of funding that include taxes, fees, and revenues from government institutions. Public expenditures: Money spent by the state to run public facilities (such as health, education, and defense) and to support investment. Public debt: The state resorts to internal or external borrowing when a budget deficit occurs to finance major projects.'
    }
  },
  
]
      },
      {
        id: 'pf-2',
        title: { ar: 'أساسيات قانون الضرائب', fr: 'Fondamentaux du Droit Fiscal', en: 'Tax Law Fundamentals' },
         videoUrl: 'https://www.youtube.com/watch?v=lYPgdlgJyfM',
        description: { ar: 'هياكل الإيرادات الضريبية.', fr: 'Structures des recettes fiscales.', en: 'Tax revenue structures.' },
      definitions: [
  {
    id: '1',
    title: {
      ar: ' الضرائب المباشرة ',
      fr: 'Impôts directs',
      en: 'Direct Taxes'
    },
    description: {
      ar: 'تُفرض مباشرة على الدخل أو رأس المال وقت تحقيقه أو تواجده، وتتميز بأنها لا تقبل النقل للغير ويتحملها المكلف بها مباشرة:ضرائب الدخل: تُقتطع من أرباح الشركات أو الأجور والدخول الفردية.ضرائب رأس المال: تُفرض على تملك العقارات أو الثروات أو الأرباح الناتجة عن التصرف فيها.',
      fr: 'Ils frappent directement les revenus ou le capital au moment de leur réalisation ou de leur existence, et se distinguent par le fait qu\'ils ne sont pas transférables à autrui et sont supportés directement par celui qui en est responsable : Impôts sur le revenu : prélevés sur les bénéfices des sociétés ou sur les salaires et revenus des particuliers. Impôts sur le capital : imposés sur la propriété de biens immobiliers ou de richesses ou sur les bénéfices résultant de leur cession.',
      en: 'They are afraid of directing the return or the capital at the moment of realization or existence, and it is distinguished by the fact that none of the transfers are transferred to autrui and are supported directly by those who are responsible: Impôts on the return: advances to the benefices The social networks or the salaires and the return of the details. Effects on the capital: Imposes on the property of immobiliers or riches or on the benéfices resulting from the operation.'
    }
  },
  {
    id: '2',
    title: {
      ar: 'الضرائب غير المباشرة',
      fr: 'Impôts indirects',
      en: '(Indirect Taxes)'
    },
    description: {
      ar: 'تُفرض على تداول واستخدام وإنفاق هذه الدخول، وتعتبر ضرائب مستترة حيث يتم دفعها ضمن سعر السلعة أو الخدمة ويتحمل عبئها المستهلك النهائي:ضرائب الإنفاق والاستهلاك: مثل الضريبة على القيمة المضافة أو الضرائب الانتقائية (كالضرائب على التبغ والوقود).الرسوم الجمركية: تُفرض على البضائع والخدمات عند عبورها للحدود الوطنية، وتُعد مساهماً رئيسياً في ميزانية الدولة.',
      fr: 'Ils sont imposés sur la circulation, l\'utilisation et la dépense de ces revenus, et sont considérés comme des impôts cachés car ils sont payés dans le prix du bien ou du service et leur charge est supportée par le consommateur final : Taxes sur les dépenses et la consommation : comme la taxe sur la valeur ajoutée ou les taxes sélectives (comme les taxes sur le tabac et les carburants). Droits de douane : imposés sur les biens et services lorsqu\'ils franchissent les frontières nationales et sont considérés comme une contribution majeure au budget de l\'État.',
      en: 'They are imposed on the circulation, use and spending of these incomes, and they are considered hidden taxes as they are paid within the price of the good or service and their burden is borne by the final consumer: Expenditure and consumption taxes: such as value-added tax or selective taxes (such as taxes on tobacco and fuel). Customs duties: imposed on goods and services when they cross national borders, and are considered a major contributor to the state budget.'
    }
  },
  {
    id: '3',
    title: {
      ar: 'القواعد الأساسية للضريبة',
      fr: 'Règles fiscales de base',
      en: 'Basic rules of tax'
    },
    description: {
      ar: 'لكي يؤدي الهيكل الضريبي غايته بكفاءة، فإنه يستند في قانون الضرائب إلى مبادئ ومعايير فنية:العدالة: أن تتوزع الأعباء الضريبية على الأفراد وفقاً لمقدرتهم المالية.اليقين: أن تكون قواعد حساب الضريبة ومواعيد سدادها واضحة وغير قابلة للتأويل.الملائمة: أن يتم تحصيل الضريبة في الموعد وبالطريقة الأكثر ملاءمة للمكلف.الاقتصاد: تقليل نفقات تحصيل الجباية قدر الإمكان مقارنة بحصيلتها.',
      fr: 'Pour que la structure fiscale atteigne efficacement son objectif, la loi fiscale est basée sur des principes et des normes techniques : Justice : les charges fiscales sont réparties entre les individus en fonction de leur capacité financière. Certitude : que les règles de calcul de la taxe et les dates de son paiement sont claires et non sujettes à interprétation. Adéquation : que l\'impôt soit collecté à temps et de la manière la plus appropriée pour le contribuable. Économie : réduire au maximum les frais de collecte par rapport à ses recettes.',
      en: 'In order for the tax structure to achieve its purpose efficiently, the tax law is based on technical principles and standards: Justice: that the tax burdens are distributed among individuals according to their financial ability. Certainty: that the rules for calculating the tax and the dates for its payment are clear and not open to interpretation. Appropriateness: that the tax is collected on time and in the most appropriate manner for the taxpayer. Economy: reducing the collection expenses as much as possible compared to its proceeds.'
    }
  },
 
]
      },
      {
        id: 'pf-3',
        title: { ar: 'الإيرادات والنفقات العامة', fr: 'Recettes/Dépenses Publiques', en: 'Public Revenue/Expenditure' },
        videoUrl: 'https://www.youtube.com/watch?v=3enFku8JDNE',
        description: { ar: 'تدفق الأموال الحكومية.', fr: 'Flux des fonds gouvernementaux.', en: 'Flow of government funds.' },
        definitions: [
          {
            id: '1',
            title: { ar: 'الإيرادات', fr: 'Recettes', en: 'Revenues' },
            description: { ar: 'الإيرادات في القانون هي مجموع الأموال والموارد المالية (النقدية أو العينية) التي تدخل في ذمة الدولة أو المؤسسات العامة أو الخاصة. يُحدد القانون مصادر هذه الأموال، آليات تحصيلها، وطرق إنفاقها لضمان تغطية الاحتياجات العامة أو تحقيق الأهداف الربحية وفقاً للتشريعات المنظمة.', fr: 'En droit, les revenus correspondent au total des fonds et des ressources financières (en espèces ou en nature) qui entrent en possession de l\'État ou des institutions publiques ou privées. La loi détermine les sources de ces fonds, les mécanismes de collecte et les méthodes de dépenses pour garantir la couverture des besoins publics ou la réalisation des objectifs de profit conformément à la législation réglementaire.', en: 'Revenues in law are the total funds and financial resources (cash or in-kind) that come into the possession of the state or public or private institutions. The law determines the sources of these funds, the mechanisms for collecting them, and the methods of spending them to ensure covering public needs or achieving profit goals in accordance with regulating legislation.' }
          },
          {
            id: '2',
            title: { ar: 'النفقات', fr: 'Dépenses', en: 'Expenditures' },
            description: { ar: 'تُعرّف النفقات في القانون، وتحديداً في القانون المالي والإداري، على أنها مبالغ نقدية تقوم الدولة أو أحد أشخاص القانون العام بإنفاقها؛ بهدف إشباع حاجة عامة أو تحقيق منفعة للمجتمع. بينما في قانون الأسرة، تُقصد بها المبالغ المالية الواجبة شرعاً وقانوناً للإنفاق على الزوجة أو الأولاد لتغطية تكاليف المعيشة الأساسية.', fr: 'Les dépenses sont définies dans la loi, en particulier dans le droit financier et administratif, comme les sommes d\'argent dépensées par l\'État ou une personne de droit public ; Dans le but de satisfaire un besoin public ou d’apporter un bénéfice à la société. En droit de la famille, cela signifie les sommes d\'argent qui doivent légalement et légalement être dépensées pour la femme ou les enfants afin de couvrir les frais de subsistance de base.', en: 'Expenditures are defined in law, specifically in financial and administrative law, as amounts of cash spent by the state or a public law person; With the aim of satisfying a public need or achieving a benefit to society. While in family law, it means the amounts of money that are legally and legally required to be spent on the wife or children to cover basic living costs.' }
          },
           {
            id: '3',
            title: { ar: 'الإيرادات العامة (مصادر التدفق المالي للدولة)', fr: 'Recettes publiques (sources des flux financiers de l’État)', en: 'Public revenues (sources of the state’s financial flow)' },
            description: { ar: 'هي الأموال التي تحصل عليها الحكومة وتجمعها من مصادر مختلفة لتمويل نفقاتها، وتتوزع على:الإيرادات السيادية (الضرائب والرسوم): تشمل الضرائب المباشرة (مثل ضريبة الدخل) وغير المباشرة (مثل القيمة المضافة والرسوم الجمركية).إيرادات أملاك الدولة: الأرباح الناتجة عن استثمار الأصول الحكومية، أرباح الشركات المملوكة للدولة، وعوائد استغلال الموارد الطبيعية.الاقتراض العام: تلجأ له الدولة عند وجود عجز مالي، سواء عبر إصدار سندات خزينة محلية أو الاقتراض من المؤسسات الدولية', fr: 'Il s\'agit de l\'argent que le gouvernement obtient et collecte auprès de diverses sources pour financer ses dépenses, et qui est réparti entre : Les revenus souverains (taxes et redevances) : comprennent les impôts directs (tels que l\'impôt sur le revenu) et les impôts indirects (tels que la valeur ajoutée et les droits de douane). Revenus de la propriété de l\'État : bénéfices résultant de l\'investissement des actifs de l\'État, bénéfices des entreprises publiques et revenus de l\'exploitation des ressources naturelles. L\'emprunt public : l\'État y a recours en cas de déficit financier, que ce soit en émettant des bons du Trésor local ou en empruntant auprès des institutions internationales.', en: 'It is the money that the government obtains and collects from various sources to finance its expenditures, and is distributed among: Sovereign revenues (taxes and fees): include direct taxes (such as income tax) and indirect taxes (such as value added and customs duties). State property revenues: profits resulting from the investment of government assets, profits of state-owned companies, and revenues from the exploitation of natural resources. Public borrowing: the state resorts to it when there is a financial deficit, whether through issuing local treasury bonds or borrowing from international institutions.' }
          },
           {
            id: '4',
            title: { ar: 'النفقات العامة (أوجه صرف الأموال الحكومية)', fr: 'Dépenses publiques (comment les fonds gouvernementaux sont dépensés)', en: 'Public expenditures (how government funds are spent)' },
            description: { ar: 'هي المبالغ النقدية التي تنفقها الهيئات والمؤسسات العامة لتسيير المرافق العمومية وتحقيق المنفعة، وتنقسم إلى:النفقات الجارية (التشغيلية): مبالغ دورية لضمان سير عمل الدولة، مثل أجور ورواتب موظفي القطاع العام، وتكاليف صيانة وتسيير الإدارات.النفقات الاستثمارية (الرأسمالية): إنفاق مخصص لإنشاء بنية تحتية جديدة (طرق، مستشفيات، مدارس)، والذي يساهم بشكل مباشر في تحفيز النمو الاقتصادي.نفقات التحويل (إعادة التوزيع): الأموال التي تضخها الحكومة في المجتمع لإعادة توزيع الدخل، مثل برامج الدعم الاجتماعي، إعانات البطالة، والتقاعد.', fr: 'Il s\'agit des sommes en espèces dépensées par les organismes et institutions publics pour gérer les installations publiques et obtenir les avantages, et sont divisées en : Dépenses courantes (de fonctionnement) : sommes périodiques destinées à assurer le fonctionnement de l\'État, telles que les salaires et traitements des employés du secteur public, et les coûts d\'entretien et de fonctionnement des services. Dépenses d\'investissement (en capital) : dépenses affectées à la création de nouvelles infrastructures (routes, hôpitaux, écoles), qui contribuent directement à stimuler la croissance économique. Dépenses de transfert (redistribution) : argent que le gouvernement injecte dans la société pour redistribuer les revenus, comme les programmes de soutien social, les allocations de chômage et la retraite.', en: 'These are the cash sums spent by public bodies and institutions to run public facilities and achieve the benefit, and are divided into: Current (operating) expenditures: periodic sums to ensure the functioning of the state, such as wages and salaries of public sector employees, and the costs of maintaining and running departments. Investment (capital) expenditures: spending allocated to creating new infrastructure (roads, hospitals, schools), which directly contributes to stimulating economic growth. Transfer (redistribution) expenditures: Money that the government pumps into society to redistribute income, such as Social support programs, unemployment benefits, and retirement.' }
          }
        ]
      },
      {
        id: 'pf-4',
        title: { ar: 'الإدارة المالية', fr: 'Administration Financière', en: 'Financial Administration' },
        videoUrl: 'https://www.youtube.com/watch?v=lYPgdlgJyfM',
        description: { ar: 'آليات الرقابة المالية.', fr: 'Mécanismes de contrôle financier.', en: 'Financial control mechanisms.' },
        definitions: [
          {
            id: '1',
            title: { ar: 'الإدارة المالية', fr: 'Administration Financière', en: 'Financial Administration' },
            description: { ar: 'يقصد بالإدارة المالية في القانون مجموعة القواعد والآليات القانونية التي تنظم طرق الحصول على الأموال، وإدارتها، وإنفاقها داخل المؤسسات، سواء كانت عامة (كالدولة والمؤسسات العمومية) أو خاصة (كالشركات)، بهدف تحقيق التوازن المالي، ضمان استدامة الكيانات، والالتزام بالشفافية.', fr: 'En droit, la gestion financière désigne l\'ensemble des règles et mécanismes juridiques qui réglementent les méthodes d\'obtention, de gestion et de dépense d\'argent au sein des institutions, qu\'elles soient publiques (comme l\'État et les institutions publiques) ou privées (comme les entreprises), dans le but d\'atteindre l\'équilibre financier, d\'assurer la pérennité des entités et de s\'engager en matière de transparence.', en: 'Financial management in law means the set of legal rules and mechanisms that regulate the methods of obtaining, managing, and spending money within institutions, whether public (such as the state and public institutions) or private (such as companies), with the aim of achieving financial balance, ensuring the sustainability of entities, and committing to transparency.' }
          },
            {
            id: '2',
            title: { ar: 'الرقابة الداخلية', fr: 'Contrôle interne', en: 'Internal control' },
            description: { ar:' تشمل مجموعة السياسات والإجراءات المطبقة داخل المؤسسة لضمان سير العمل بانتظام وحماية الموارد؛ ومنها:الفصل بين المهام: ضمان عدم تولي شخص واحد مسؤولية تسجيل المعاملة، واعتمادها، وحفظ الأصل المتعلق بها.نظام التفويض والصلاحيات: تحديد مستويات محددة للموافقة على الصرف والاعتمادات المالية.الضوابط المادية: حماية الأصول النقدية والمخزون من خلال الخزائن الحديدية، وأنظمة الأمان، وتحديد الأشخاص المصرح لهم بالوصول إليها. ' , fr:  'Il comprend l\'ensemble des politiques et procédures mises en œuvre au sein d\'une organisation pour assurer un flux de travail régulier et protéger les ressources ; Parmi eux : Séparation des tâches : garantir qu\'aucune personne n\'est responsable de l\'enregistrement de la transaction, de son approbation et de la préservation de l\'actif associé. Système d’autorisation et d’autorité : spécification de niveaux spécifiques pour l’approbation des décaissements financiers et des crédits. Contrôles physiques : protéger les liquidités et les stocks grâce à des coffres-forts en fer et des systèmes de sécurité, et déterminer les personnes autorisées à y accéder.', en: 'It includes the set of policies and procedures implemented within an organization to ensure regular workflow and protect resources; Among them: Separation of duties: ensuring that no single person is responsible for registering the transaction, approving it, and preserving the related asset. Authorization and authority system: specifying specific levels for approving financial disbursements and credits. Physical controls: protecting cash assets and inventory through iron safes and security systems, and determining the persons authorized to access them.'}
          }, {
            id: '3',
            title: { ar: 'الرقابة المحاسبية والتقارير', fr: 'Contrôle comptable et rapports', en: 'Accounting control and reports' },
            description: { ar:' التسويات البنكية: مطابقة أرصدة الدفاتر بشكل دوري مع كشوفات الحسابات البنكية لاكتشاف أي أخطاء أو تلاعب.التقارير المالية الدورية: إعداد قوائم الدخل والميزانية العمومية بشكل منتظم لمراقبة الأداء المالي. ' , fr:  'Rapprochements bancaires : rapprocher régulièrement les soldes comptables avec les relevés bancaires pour détecter toute erreur ou falsification. Rapports financiers périodiques : Préparer régulièrement les comptes de résultat et les bilans pour surveiller la performance financière.', en: 'Bank reconciliations: Regularly reconciling book balances with bank statements to detect any errors or tampering. Periodic financial reports: Preparing income statements and balance sheets on a regular basis to monitor financial performance.'}
          }, {
            id: '4',
            title: { ar: 'التدقيق الداخلي والخارجي', fr: 'Audit interne et externe', en: 'Internal and external audit' },
            description: { ar:' التدقيق الداخلي: فحص وتقييم مدى كفاءة إجراءات الرقابة الداخلية من قِبل موظفين مستقلين داخل المؤسسة。التدقيق الخارجي: مراجعة القوائم المالية بواسطة محاسب قانوني مستقل للتأكد من مدى التزامها بالمعايير المحاسبية وإصدار تقرير شفاف. ' , fr:  'Audit interne : Examen et évaluation de l\'efficacité des procédures de contrôle interne par des employés indépendants au sein de l\'organisation. Audit externe : Examen des états financiers par un expert-comptable indépendant pour s\'assurer de leur conformité aux normes comptables et émettre un rapport transparent.', en: 'Internal audit: Examination and evaluation of the efficiency of internal control procedures by independent employees within the organization. External audit: Review of financial statements by an independent chartered accountant to ensure their compliance with accounting standards and issue a transparent report.'}
          }, {

           id: '5',
            title: { ar: 'الرقابة الخارجية (في القطاع العام)', fr: 'Contrôle externe (dans le secteur public)', en: 'External oversight (in the public sector)' },
            description: { ar:' الأجهزة العليا للرقابة: تتولى الهيئات الحكومية (مثل المجالس الأعلى للحسابات أو دواوين المحاسبة) مهمة الرقابة على المال العام للتأكد من سلامة التصرفات المالية وفق القوانين واللوائح。 ' , fr:  'Institutions supérieures de contrôle : les organismes gouvernementaux (tels que les Conseils supérieurs des comptes ou les bureaux de comptabilité) sont chargés de superviser les fonds publics afin de garantir l\'intégrité des transactions financières conformément aux lois et réglementations.', en: 'Supreme Audit Institutions: Government bodies (such as the Supreme Councils of Accounts or accounting offices) are responsible for supervising public funds to ensure the integrity of financial transactions in accordance with laws and regulations.'}
          },
        ]
      },
      {
        id: 'pf-5',
        title: { ar: 'المراجعة والرقابة', fr: 'Audit/Contrôle', en: 'Audit/Control' },
        videoUrl: 'https://www.youtube.com/watch?v=QrQbGO9mUiU',
        description: { ar: 'الشفافية في المالية العامة.', fr: 'Transparence des finances publiques.', en: 'Transparency in public finance.' },
        definitions: [
          {
            id: '1',
            title: { ar: 'المراجعة', fr: 'Audit', en: 'Audit' },
            description: { ar: 'التعريف القانوني: هي مجموعة التدابير والسياسات والإجراءات القانونية والإدارية التي تضعها السلطة المختصة (سواء المشرع أو إدارة المؤسسة) لضمان سير العمل بدقة، ومنع وقوع الانحرافات أو الأخطاء أو التجاوزات المالية والإدارية قبل حدوثها.أهدافها:منع الفساد.حماية الأصول.التحقق من تنفيذ القوانين واللوائح التنظيمية', fr: 'Définition juridique : Il s\'agit d\'un ensemble de mesures, politiques et procédures juridiques et administratives établies par l\'autorité compétente (qu\'il s\'agisse du législateur ou de la direction de l\'institution) pour garantir le bon déroulement des travaux et prévenir les écarts, erreurs ou violations financières et administratives avant qu\'ils ne se produisent. Ses objectifs : prévenir la corruption. protéger les actifs. vérifier l’application des lois et règlements', en: 'Legal definition: It is a set of legal and administrative measures, policies, and procedures established by the competent authority (whether the legislator or the institution’s management) to ensure the accurate progress of work, and to prevent deviations, errors, or financial and administrative violations before they occur. Its objectives: preventing corruption. protecting assets. verifying the implementation of laws and regulations' }
          },
          {
            id: '2',
            title: { ar: 'الرقابة', fr: 'Contrôle', en: 'Control' },
            description: { ar: 'التعريف القانوني: هي عملية فحص وتقييم منهجية، مستقلة وموضوعية، للسجلات، المستندات، والبيانات المالية والإدارية. تهدف إلى التأكد من مدى صحتها، وقانونيتها، ومطابقتها للمعايير والأنظمة المعمول بها.أهدافها:التحقق من صحة القوائم المالية.تقييم كفاءة وفعالية أنظمة الرقابة الداخلية.إصدار تقرير قانوني محايد يفيد بمدى التزام الجهة بالمعايير.', fr: 'Définition juridique : Il s\'agit d\'un processus d\'examen et d\'évaluation systématique, indépendant et objectif des dossiers, des documents et des données financières et administratives. Elle vise à s’assurer de l’étendue de sa validité, de sa légalité et de sa conformité aux normes et réglementations applicables. Ses objectifs : Vérifier la validité des états financiers. Évaluer l’efficience et l’efficacité des systèmes de contrôle interne. Délivrer un rapport juridique impartial indiquant le degré de conformité de l’entité aux normes.', en: 'Legal definition: It is a systematic, independent and objective examination and evaluation process of records, documents, and financial and administrative data. It aims to ensure the extent of its validity, legality, and conformity with applicable standards and regulations. Its objectives: Verifying the validity of the financial statements. Evaluating the efficiency and effectiveness of internal control systems. Issuing an impartial legal report stating the extent of the entity’s compliance with the standards.' }
          },
           {
    id: '3',
    title: {
      ar: 'الفرق بين المراجعة والرقابة في القانون',
      fr: 'La différence entre contrôle et surveillance en droit',
      en: 'The difference between review and oversight in law'
    },
    description: {
      ar: 'يمكن تلخيص الفرق الجوهري بينهما في نقطتين أساسيتين:التوقيت: الرقابة إجراء استباقي يتم أثناء تنفيذ العمليات (مثال: طلب اعتماد مالي قبل الصرف). أما المراجعة فهي إجراء لاحق يتم بعد إتمام العمليات للتأكد من صحتها (مثال: فحص فواتير الصرف بنهاية العام).المسؤولية: الرقابة هي مسؤولية الإدارة التنفيذية التي تدير الأعمال يومياً. في حين أن المراجعة هي وظيفة تقييمية مستقلة يقوم بها مراجعون داخليون أو خارجيون معتمدون لتقديم تقارير محايدة للإدارة العليا أو الجهات الرقابية.',
      fr: 'La différence fondamentale entre eux peut être résumée en deux points fondamentaux : Calendrier : Le contrôle est une mesure proactive qui a lieu lors de la mise en œuvre des opérations (par exemple : demander l\'approbation financière avant le décaissement). Quant à l\'examen, il s\'agit d\'une procédure ultérieure qui a lieu après la réalisation des opérations pour s\'assurer de leur exactitude (par exemple : examen des factures d\'échange en fin d\'année). Responsabilité : La surveillance relève de la responsabilité de la direction exécutive qui gère l\'entreprise au quotidien. L’audit est une fonction d’évaluation indépendante exercée par des auditeurs internes ou externes certifiés pour fournir des rapports impartiaux à la haute direction ou aux autorités de régulation.',
      en: 'The fundamental difference between them can be summarized in two basic points: Timing: Control is a proactive measure that takes place during the implementation of operations (for example: requesting financial approval before disbursement). As for the review, it is a subsequent procedure that takes place after the completion of the operations to ensure their accuracy (for example: examining exchange invoices at the end of the year). Responsibility: Oversight is the responsibility of the executive management that manages the business on a daily basis. While auditing is an independent evaluative function carried out by certified internal or external auditors to provide impartial reports to senior management or regulatory authorities.'
    }
  },
        ]
      },
      {
        id: 'pf-6',
        title: { ar: 'القانون المالي الدولي', fr: 'Droit Financier International', en: 'International Financial Law' },
        videoUrl: '',
        description: { ar: 'التمويل عبر الحدود.', fr: 'Finance transfrontalière.', en: 'Cross-border finance.' },
        definitions: [
  {
    id: '1',
    title: {
      ar: 'ركائز التمويل عبر الحدود',
      fr: 'Piliers du financement transfrontalier',
      en: 'Pillars of cross-border financing'
    },
    description: {
      ar: 'تتنوع الآليات القانونية والمالية التي تتدفق من خلالها الأموال بين الدول لتشمل عدة مصادر رئيسية:التمويل الرسمي الدولي: تمويل تقوده منظمات دولية مثل صندوق النقد الدولي والبنك الدولي، ويخضع لشروط اقتصادية وسياسية صارمة.تمويل التجارة الدولية: يشمل التمويل البنكي قصير ومتوسط الأجل لعمليات التصدير والاستيراد، ويشمل الاعتمادات المستندية.الاستثمار الأجنبي المباشر: تدفقات نقدية طويلة الأجل من شركات أو أفراد في دولة إلى أخرى لإنشاء مشاريع إنتاجية.التمويل الرقمي التشاركي: التمويل التعاوني عبر الحدود الذي تعتمد فيه الدول أطراً مؤسسية وقانونية لجمع الأموال رقمياً لتمويل الشركات والمشاريع',
      fr: 'Les mécanismes juridiques et financiers par lesquels l\'argent circule entre les pays varient et incluent plusieurs sources principales : Financement international officiel : financement mené par des organisations internationales telles que le Fonds monétaire international et la Banque mondiale, et soumis à des conditions économiques et politiques strictes. Financement du commerce international : comprend les financements bancaires à court et moyen terme des opérations d\'exportation et d\'importation, ainsi que les crédits documentaires. Investissement direct étranger : flux de trésorerie à long terme d\'entreprises ou de particuliers d\'un pays à un autre pour établir des projets productifs. Financement numérique participatif : financement coopératif transfrontalier dans lequel les pays adoptent des cadres institutionnels. Et légal de lever des fonds numériquement pour financer des entreprises et des projets',
      en: 'The legal and financial mechanisms through which money flows between countries vary to include several main sources: Official international financing: financing led by international organizations such as the International Monetary Fund and the World Bank, and subject to strict economic and political conditions. International trade financing: includes short- and medium-term bank financing for export and import operations, and includes documentary credits. Foreign direct investment: long-term cash flows from companies or individuals in one country to another to establish productive projects. Participatory digital financing: cross-border cooperative financing in which countries adopt institutional frameworks. And legal to raise money digitally to finance companies and projects'
    }
  },
  {
    id: '2',
    title: {
      ar: 'الإطار القانوني والمؤسسي',
      fr: 'Cadre juridique et institutionnel',
      en: 'Legal and institutional framework'
    },
    description: {
      ar: 'تخضع هذه التدفقات النقدية لمنظومة من القواعد الحاكمة:المؤسسات المالية الدولية: تمثل الأطر التنظيمية الأساسية (مثل البنك الدولي وصندوق النقد) التي تدير السياسات النقدية والمالية العالمية وتضع "شرطية" الإصلاح الاقتصادي للدول المستفيدة.القوانين الوطنية: تفرض كل دولة، بما فيها السلطات بالمغرب، قوانين خاصة تراقب الصرف الأجنبي، قوانين التمويل التعاوني، والقوانين التنظيمية للمالية العامة لضبط تحويلات العملات الأجنبية.القانون المالي الدولي: مجموعة المعاهدات والاتفاقيات الدولية التي تحمي الاستثمارات الأجنبية، تمنع الازدواج الضريبي، وتحدد آليات تسوية المنازعات المالية العابرة للحدود.',
      fr: 'Ces flux de trésorerie sont soumis à un système de règles de gouvernance : Institutions financières internationales : elles représentent les cadres réglementaires de base (tels que la Banque mondiale et le Fonds monétaire) qui gèrent les politiques monétaires et financières mondiales et fixent la « conditionnalité » des réformes économiques pour les pays bénéficiaires. Lois nationales : Chaque pays, y compris les autorités marocaines, impose des lois spéciales qui contrôlent les changes, des lois sur le financement coopératif et des lois de réglementation des finances publiques pour contrôler les transferts de devises. Droit financier international : Un groupe de traités et d\'accords internationaux qui protègent les investissements étrangers et préviennent la double imposition. Il précise les mécanismes de règlement des différends financiers transfrontaliers.',
      en: 'These cash flows are subject to a system of governing rules: International financial institutions: They represent the basic regulatory frameworks (such as the World Bank and the Monetary Fund) that manage global monetary and financial policies and set the “conditionality” of economic reform for beneficiary countries. National laws: Each country, including the authorities in Morocco, imposes special laws that control foreign exchange, cooperative financing laws, and public finance regulatory laws to control foreign currency transfers. International financial law: A group of international treaties and agreements that protect foreign investments, prevent double taxation, It specifies mechanisms for settling cross-border financial disputes.'
    }
  },
  {
    id: '3',
    title: {
      ar: ' ارتباط التمويل الدولي بالمالية العامة',
      fr: 'Le lien entre finance internationale et finances publiques',
      en: 'The link between international finance and public finance'
    },
    description: {
      ar: 'الدين السيادي: تلجأ الدول للأسواق الدولية لتمويل عجز الموازنة العامة، مما يضع التزامات قانونية ومالية طويلة الأجل.شرطية الإصلاح: غالباً ما تتطلب القروض الدولية التزام الدولة المقترضة بإصلاحات هيكلية في قطاع المالية العامة (مثل ترشيد الدعم وإصلاح الضرائب).',
      fr: 'Dette souveraine : les pays ont recours aux marchés internationaux pour financer le déficit budgétaire public, ce qui crée des obligations juridiques et financières à long terme. Conditionnalité des réformes : les prêts internationaux exigent souvent que le pays emprunteur s’engage dans des réformes structurelles du secteur des finances publiques (telles que la rationalisation des subventions et la réforme fiscale).',
      en: 'Sovereign debt: Countries resort to international markets to finance the public budget deficit, which creates long-term legal and financial obligations. Reform conditionality: International loans often require the borrowing country to commit to structural reforms in the public finance sector (such as rationalizing subsidies and tax reform).'
    }
  },
  {
    id: '4',
    title: {
      ar: 'التمويل البديل والابتكار المالي',
      fr: 'Finance alternative et innovation financière',
      en: 'Alternative finance and financial innovation'
    },
    description: {
      ar: 'برزت حديثاً تشريعات وقوانين تؤطر آليات التمويل الجماعي/التعاوني العابر للحدود، والتي تتيح جمع الأموال عبر المنصات الرقمية للمشاريع المختلفة.',
      fr: 'Des lois et des lois ont récemment émergé pour encadrer les mécanismes transfrontaliers de financement participatif/coopératif, qui permettent la collecte de fonds via des plateformes numériques pour divers projets.',
      en: 'Legislation and laws have recently emerged framing cross-border crowdfunding/cooperative funding mechanisms, which allow the collection of funds via digital platforms for various projects.'
    }
  }
]
      }
    ]
  }
];