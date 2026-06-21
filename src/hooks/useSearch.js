import { useState, useEffect } from 'react';

const coursesData = [
  {
    id: 'private-criminal-law',
    title: 'Private Criminal Law',
    instructor: 'Dr. Jawhar Wafaa',
    instructorAr: 'د. جوهر وفاء',
    description: 'Comprehensive study of criminal law principles, offenses, and legal procedures in private criminal matters.',
    lessons: [
      {
        id: 'pcl-1',
        title: 'Introduction to Criminal Law',
        duration: '45 min',
        videoUrl: '',
        notes: 'Criminal law encompasses the body of rules and statutes that define conduct prohibited by the government because it threatens and harms public safety and welfare.',
        definitions: [
          { term: 'Mens Rea', definition: 'The mental element of a crime; the intention or knowledge of wrongdoing.' },
          { term: 'Actus Reus', definition: 'The physical element of a crime; the voluntary act or omission that constitutes the offense.' }
        ]
      },
      {
        id: 'pcl-2',
        title: 'Elements of Criminal Liability',
        duration: '52 min',
        videoUrl: '',
        notes: 'Criminal liability requires both a guilty act (actus reus) and a guilty mind (mens rea), along with causation linking the act to the harm.',
        definitions: [
          { term: 'Causation', definition: 'The link between the defendant\'s conduct and the prohibited result.' },
          { term: 'Strict Liability', definition: 'Offenses that do not require proof of mens rea for conviction.' }
        ]
      }
    ]
  },
  {
    id: 'family-law',
    title: 'Family Law',
    instructor: 'Prof. latifa kabich',
    instructorAr: 'أ.د. لطيفة قبيش',
    description: 'Examination of legal principles governing marriage, divorce, custody, and family relationships.',
    lessons: [
      {
        id: 'fl-1',
        title: 'Marriage and Legal Capacity',
        duration: '48 min',
        videoUrl: '',
        notes: 'Marriage is a legal contract requiring mutual consent, legal capacity, and compliance with formal requirements.',
        definitions: [
          { term: 'Legal Capacity', definition: 'The ability to enter into legally binding agreements, determined by age and mental competence.' },
          { term: 'Marital Contract', definition: 'A legally enforceable agreement between spouses defining rights and obligations.' }
        ]
      },
      {
        id: 'fl-2',
        title: 'Divorce and Separation',
        duration: '55 min',
        videoUrl: '',
        notes: 'Divorce proceedings involve dissolution of marriage, division of assets, and determination of custody and support obligations.',
        definitions: [
          { term: 'No-Fault Divorce', definition: 'Dissolution of marriage without requiring proof of wrongdoing by either party.' },
          { term: 'Custody', definition: 'Legal right and responsibility to care for a child, including physical and legal custody.' }
        ]
      }
    ]
  },
  {
    id: 'administrative-activity',
    title: 'Administrative Activity',
    instructor: 'Dr. Haydara Abd Karim',
    instructorAr: 'د. حيضرة عبد الكريم',
    description: 'Study of administrative law, government agencies, regulatory procedures, and judicial review.',
    lessons: [
      {
        id: 'aa-1',
        title: 'Principles of Administrative Law',
        duration: '50 min',
        videoUrl: '',
        notes: 'Administrative law governs the activities of government agencies, ensuring they act within legal authority and follow proper procedures.',
        definitions: [
          { term: 'Ultra Vires', definition: 'Actions beyond the legal authority granted to an administrative body.' },
          { term: 'Judicial Review', definition: 'Court examination of administrative decisions to ensure legality and procedural fairness.' }
        ]
      },
      {
        id: 'aa-2',
        title: 'Regulatory Procedures',
        duration: '47 min',
        videoUrl: '',
        notes: 'Administrative agencies must follow established procedures when creating regulations, including notice, comment periods, and publication.',
        definitions: [
          { term: 'Rulemaking', definition: 'The process by which administrative agencies create regulations with the force of law.' },
          { term: 'Due Process', definition: 'Fair procedures required before government action affects individual rights.' }
        ]
      }
    ]
  },
  {
    id: 'civil-liability',
    title: 'Civil Liability',
    instructor: 'Prof. Malik Mostapha',
    instructorAr: 'أ.د. مالك مصطفى',
    description: 'Analysis of tort law, negligence, damages, and civil remedies for wrongful conduct.',
    lessons: [
      {
        id: 'cl-1',
        title: 'Foundations of Tort Law',
        duration: '53 min',
        videoUrl: '',
        notes: 'Tort law provides remedies for civil wrongs, allowing injured parties to seek compensation for harm caused by others.',
        definitions: [
          { term: 'Tort', definition: 'A civil wrong causing harm or loss, resulting in legal liability for the wrongdoer.' },
          { term: 'Negligence', definition: 'Failure to exercise reasonable care, resulting in harm to another person.' }
        ]
      },
      {
        id: 'cl-2',
        title: 'Damages and Remedies',
        duration: '49 min',
        videoUrl: '',
        notes: 'Compensatory damages aim to restore the injured party to their position before the harm, while punitive damages punish egregious conduct.',
        definitions: [
          { term: 'Compensatory Damages', definition: 'Monetary award to compensate for actual losses and injuries suffered.' },
          { term: 'Punitive Damages', definition: 'Additional damages awarded to punish defendant and deter similar conduct.' }
        ]
      }
    ]
  },
  {
    id: 'social-law',
    title: 'Social Law',
    instructor: 'Dr. Al Ailmi Ilham',
    instructorAr: 'د. العلمي إلهام',
    description: 'Exploration of labor law, social security, employment rights, and workplace regulations.',
    lessons: [
      {
        id: 'sl-1',
        title: 'Employment Law Fundamentals',
        duration: '46 min',
        videoUrl: '',
        notes: 'Employment law regulates the relationship between employers and employees, protecting worker rights and establishing workplace standards.',
        definitions: [
          { term: 'Employment Contract', definition: 'Agreement defining terms of employment, including duties, compensation, and termination conditions.' },
          { term: 'Wrongful Termination', definition: 'Dismissal of an employee in violation of legal protections or contractual terms.' }
        ]
      },
      {
        id: 'sl-2',
        title: 'Social Security Systems',
        duration: '51 min',
        videoUrl: '',
        notes: 'Social security provides financial protection through retirement benefits, disability insurance, and unemployment compensation.',
        definitions: [
          { term: 'Social Insurance', definition: 'Government programs providing economic security against risks like unemployment and disability.' },
          { term: 'Collective Bargaining', definition: 'Negotiation between employers and employee representatives to determine working conditions.' }
        ]
      }
    ]
  },
  {
    id: 'public-finance',
    title: 'Public Finance',
    instructor: 'Prof. Al Haska Hicham',
    instructorAr: 'أ.د. الحسكة هشام',
    description: 'Study of government budgeting, taxation, public expenditure, and fiscal policy.',
    lessons: [
      {
        id: 'pf-1',
        title: 'Taxation Principles',
        duration: '54 min',
        videoUrl: '',
        notes: 'Taxation systems must balance revenue generation with fairness, efficiency, and economic impact considerations.',
        definitions: [
          { term: 'Progressive Tax', definition: 'Tax system where rate increases as taxable amount increases.' },
          { term: 'Tax Incidence', definition: 'Analysis of who ultimately bears the economic burden of a tax.' }
        ]
      },
      {
        id: 'pf-2',
        title: 'Budget and Fiscal Policy',
        duration: '48 min',
        videoUrl: '',
        notes: 'Government budgets allocate resources to public services while fiscal policy uses taxation and spending to influence economic conditions.',
        definitions: [
          { term: 'Fiscal Policy', definition: 'Government use of taxation and spending to influence economic activity.' },
          { term: 'Public Debt', definition: 'Total amount owed by government from borrowing to finance expenditures.' }
        ]
      }
    ]
  }
];

export function useSearch(query) {
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    const searchQuery = query.toLowerCase().trim();
    const searchResults = [];

    coursesData.forEach(course => {
      course.lessons.forEach(lesson => {
        // Search in lesson title and notes
        const lessonMatch = 
          lesson.title.toLowerCase().includes(searchQuery) ||
          lesson.notes.toLowerCase().includes(searchQuery);

        if (lessonMatch) {
          searchResults.push({
            type: 'lesson',
            courseId: course.id,
            courseTitle: course.title,
            lessonId: lesson.id,
            title: lesson.title,
            content: lesson.notes,
            instructor: course.instructor
          });
        }

        // Search in definitions
        lesson.definitions.forEach(def => {
          const defMatch = 
            def.term.toLowerCase().includes(searchQuery) ||
            def.definition.toLowerCase().includes(searchQuery);

          if (defMatch) {
            searchResults.push({
              type: 'definition',
              courseId: course.id,
              courseTitle: course.title,
              lessonId: lesson.id,
              lessonTitle: lesson.title,
              term: def.term,
              definition: def.definition,
              instructor: course.instructor
            });
          }
        });
      });
    });

    setResults(searchResults);
    setIsSearching(false);
  }, [query]);

  return { results, isSearching };
}

export { coursesData };