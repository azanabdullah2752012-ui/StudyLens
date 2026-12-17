import type { Lesson } from '../types/learning';

export const LESSONS: Lesson[] = [
  {
    id: 'fractions-proportions-101',
    title: 'Fractions & Proportions',
    subject: 'Mathematics',
    gradeLevel: 'Grades 6–8',
    estimatedMinutes: 15,
    description:
      'Master how parts relate to a whole, why equivalent fractions preserve value, and how to compare proportions accurately.',
    prerequisites: [
      'Whole-number division and multiplication facts',
      'Idea of splitting an object into equal-sized shares',
    ],
    unitRevisionPoints: [
      'Denominator = total equal parts in one whole; Numerator = selected equal parts.',
      'Multiply or divide both top and bottom by the same nonzero number to make equivalent fractions.',
      'Benchmark against 1/2 or use a common denominator before comparing fractions.',
    ],
    concepts: [
      {
        id: 'concept-1-parts',
        title: '1. Parts of a Whole',
        objective:
          'Identify what the numerator and denominator represent and write a fraction for equal parts of a whole.',
        prerequisites: ['Equal sharing into identical pieces'],
        intuitiveIntro:
          'Imagine sharing a rectangular pan of brownies with four friends. To be fair, everyone needs the exact same size piece—not one giant corner and four tiny slivers.',
        definitions: [
          {
            term: 'Whole',
            meaning: 'One complete unit (such as 1 pan, 1 bar, or 1 meter) before splitting.',
          },
          {
            term: 'Denominator',
            meaning: 'The bottom number: total number of equal parts that make up 1 whole.',
          },
          {
            term: 'Numerator',
            meaning: 'The top number: how many of those equal parts are selected.',
          },
        ],
        rulesAndFormulas: [
          'Fraction = (Selected equal parts) / (Total equal parts in 1 whole)',
          'Denominator cannot be 0.',
          'When numerator = denominator (and ≠ 0), the fraction equals 1 whole.',
        ],
        mathematicalReasoning:
          'A fraction is a division relationship: a/b means 1 whole divided into b equal pieces, taking a of those pieces.',
        realWorldApplications: [
          'Measuring cooking ingredients (e.g., 2/5 cup of oats).',
          'Tracking progress on a project or battery level (e.g., 3/4 charged).',
        ],
        textContent: {
          steps: [
            'Identify one complete whole (1 pan, 1 bar, or 1 notebook).',
            'Count the total number of equal-sized parts the whole is split into. This is the denominator (bottom number).',
            'Count how many of those equal parts are selected or shaded. This is the numerator (top number).',
          ],
          workedExamples: [
            {
              title: 'Granola Bar',
              problem: 'A granola bar is cut into 5 equal pieces and you eat 2. What fraction did you eat?',
              solutionSteps: [
                'Total equal pieces in the whole bar = 5 (denominator).',
                'Pieces eaten = 2 (numerator).',
                'Fraction eaten = 2/5.',
              ],
            },
            {
              title: 'Class Art Wall',
              problem: 'A poster board has 6 equal panels. 4 panels are painted blue. What fraction is blue?',
              solutionSteps: [
                'Total equal panels = 6 (denominator).',
                'Blue panels = 4 (numerator).',
                'Fraction painted blue = 4/6.',
              ],
            },
          ],
        },
        visualContent: {
          caption: '1 whole bar split into 5 equal parts, with 2 parts shaded (2/5)',
          diagramType: 'fraction-bar',
        },
        audioContent: {
          script:
            'Think about cutting a sandwich or a granola bar to share. Before you even count how many pieces you take, the most important rule of fractions is that every piece must be the same size. That total number of equal pieces goes on the bottom—we call it the denominator. Then, however many pieces you pick up goes on top—the numerator. So if you cut a bar into five equal pieces and take two, you have two fifths.',
          durationHint: '~22 sec',
        },
        interactiveContent: {
          prompt:
            'Move the slider to explore how the numerator changes the shaded share out of 5 equal parts (target: 2/5).',
          type: 'fraction-builder',
          targetNumerator: 2,
          targetDenominator: 5,
        },
        misconception: {
          commonMistake:
            'Writing "shaded parts / unshaded parts" (e.g., 2/3 instead of 2/5).',
          whyIncorrect:
            'The denominator always represents the total equal parts in the whole, never just the leftover unshaded pieces.',
        },
        practiceQuestions: [
          {
            type: 'application',
            level: 'application',
            prompt:
              'A notebook has 8 equal sections. You fill 3 sections with math notes and leave 5 blank. Which fraction represents the filled sections?',
            options: ['3/5', '3/8', '8/3', '5/8'],
            correctIndex: 1,
            explanation:
              '3 sections are filled (numerator) out of 8 total equal sections (denominator), giving 3/8.',
            optionFeedback: [
              '3/5 compares filled sections to blank sections. Remember: the denominator is always the TOTAL equal parts in the whole (3 + 5 = 8).',
              '',
              '8/3 puts the total on top and the selected parts on the bottom. Flip them: selected parts go in the numerator.',
              '5/8 represents the blank sections, not the filled sections.',
            ],
          },
          {
            type: 'reasoning',
            level: 'misconception',
            prompt:
              'Why can you NOT write 1/2 if you cut a sandwich into one huge piece and one tiny crumb and eat the huge piece?',
            options: [
              'Because 1/2 only works for circles',
              'Because the two parts are not equal in size',
              'Because the numerator must be bigger than 1',
              'Because crumbs cannot be counted',
            ],
            correctIndex: 1,
            explanation:
              'Fractions require the whole to be divided into equal-sized parts.',
            optionFeedback: [
              'Fractions work on any shape (bars, rectangles, circles) as long as the parts are equal.',
              '',
              '1/2 has a numerator of 1, which is completely valid when the two parts are equal.',
              'The issue is not counting—it is that the two pieces are unequal in size.',
            ],
          },
          {
            type: 'reasoning',
            level: 'transfer',
            prompt:
              'A hiker has walked 4 equal segments of a 7-segment trail. What fraction of the trail is LEFT to walk?',
            options: ['4/7', '3/7', '3/4', '7/3'],
            correctIndex: 1,
            explanation:
              '7 total segments minus 4 walked leaves 3 remaining segments out of 7 total segments: 3/7.',
            optionFeedback: [
              '4/7 is the fraction already walked. Re-read carefully: how much is LEFT to walk?',
              '',
              '3/4 compares remaining segments to walked segments instead of the whole 7-segment trail.',
              'The denominator must be the 7 total segments in the trail.',
            ],
          },
        ],
        masteryQuestion: {
          type: 'mastery',
          prompt:
            'A garden bed is divided into 10 equal plots. 7 plots have tomatoes and 3 have herbs. What fraction of the garden bed has herbs?',
          options: ['3/7', '7/10', '3/10', '10/3'],
          correctIndex: 2,
          explanation:
            '3 herb plots out of 10 total equal plots equals 3/10.',
        },
        adaptiveReteach: {
          title: 'Think of an 8-slice pizza',
          alternativeFormat: 'visual',
          explanation:
            'If a pizza has 8 equal slices and you eat 3, you ate 3 out of 8 total slices (3/8)—not 3 out of the 5 remaining slices (3/5). Always put the total equal parts in the whole on the bottom.',
        },
        remediation: {
          prerequisite: {
            causeLabel: 'Prerequisite: Counting the Whole Before Counting Parts',
            explanation:
              'Before writing a fraction, always count ALL equal pieces in the complete object first—including both shaded and unshaded pieces. That total is your denominator.',
            simplerExplanation:
              'Start simple: imagine a 4-square chocolate bar. If 1 square is eaten and 3 are left, the whole bar still had 4 squares. So the denominator is 4, never 3.',
            diagnosticQuestion: {
              type: 'application',
              prompt:
                'A small box has 4 equal compartments. 1 compartment holds a key and 3 are empty. What fraction of the whole box holds a key?',
              options: ['1/3', '1/4', '3/4'],
              correctIndex: 1,
              explanation:
                '1 compartment with a key out of 4 total compartments in the whole box = 1/4.',
            },
          },
          conceptual: {
            causeLabel: 'Concept Check: Equal Parts vs. Unshaded Parts',
            explanation:
              'A fraction compares a selected part to the ENTIRE whole, and every piece in that whole must be the exact same size.',
            simplerExplanation:
              'Think of a 6-slice pie cut into 6 identical slices: 2 slices eaten + 4 slices left = 6 slices total, so 2/6 was eaten.',
            diagnosticQuestion: {
              type: 'reasoning',
              prompt:
                'A ribbon is cut into 6 equal strips. You use 2 strips to wrap a gift. Which fraction of the whole ribbon did you use?',
              options: ['2/4', '2/6', '4/6'],
              correctIndex: 1,
              explanation:
                'You used 2 strips out of 6 total equal strips in the ribbon, which is 2/6.',
            },
          },
        },
        revisionSummary:
          'A fraction (numerator/denominator) counts selected equal parts out of the total equal parts in one whole.',
      },
      {
        id: 'concept-2-equivalent',
        title: '2. Equivalent Fractions',
        objective:
          'Explain why multiplying or dividing both parts of a fraction by the same number keeps its value unchanged.',
        prerequisites: ['Parts of a whole', 'Multiplication facts'],
        intuitiveIntro:
          'Suppose you order a medium pizza cut into 3 huge slices and eat 1 slice. Your friend orders the exact same size pizza cut into 6 smaller slices and eats 2. Neither of you ate more—you ate the exact same amount.',
        definitions: [
          {
            term: 'Equivalent Fractions',
            meaning: 'Fractions with different numerators and denominators that represent the exact same value.',
          },
          {
            term: 'Simplest Form',
            meaning: 'An equivalent fraction whose numerator and denominator share no common factor greater than 1.',
          },
        ],
        rulesAndFormulas: [
          'a/b = (a × k) / (b × k) for any nonzero whole number k.',
          'a/b = (a ÷ k) / (b ÷ k) when k divides both a and b evenly.',
        ],
        mathematicalReasoning:
          'Multiplying top and bottom by k is the same as multiplying the fraction by k/k = 1, which leaves its value unchanged.',
        realWorldApplications: [
          'Using smaller measuring spoons (e.g., two 1/8 cups instead of one 1/4 cup).',
          'Scaling recipes up or down while keeping ingredient proportions identical.',
        ],
        textContent: {
          steps: [
            'Equivalent fractions look different in numbers but cover the exact same amount of the same-sized whole.',
            'Splitting every piece into k smaller pieces multiplies both the total pieces (denominator) and your pieces (numerator) by k.',
            'Because both top and bottom scale by the same factor, the overall value stays identical.',
          ],
          workedExamples: [
            {
              title: 'Scaling Up',
              problem: 'Find an equivalent fraction for 1/3 with denominator 6.',
              solutionSteps: [
                'To turn 3 into 6, multiply by 2.',
                'Multiply the numerator by 2 as well: 1 × 2 = 2.',
                'Result: 1/3 = 2/6.',
              ],
            },
            {
              title: 'Simplifying Down',
              problem: 'Simplify 4/8 to its simplest form.',
              solutionSteps: [
                'Both 4 and 8 divide evenly by 4.',
                '4 ÷ 4 = 1 and 8 ÷ 4 = 2.',
                'Result: 4/8 = 1/2.',
              ],
            },
          ],
        },
        visualContent: {
          caption:
            '1/3 (top) and 2/6 (bottom) cover the exact same length of the whole',
          diagramType: 'equivalent-split',
        },
        audioContent: {
          script:
            'Here is a neat trick: you can change the numbers in a fraction without changing how much you actually have. Picture a chocolate bar broken into three big squares, and you have one square—that is one third. Now imagine cutting every square in half. Suddenly there are six smaller squares in total, and your share is two of them. You did not gain or lose any chocolate; you just renamed one third as two sixths.',
          durationHint: '~24 sec',
        },
        interactiveContent: {
          prompt:
            'Slide to match the exact shaded length of 1/3 using sixths (target: 2/6).',
          type: 'equivalent-matcher',
          targetNumerator: 2,
          targetDenominator: 6,
        },
        misconception: {
          commonMistake:
            'Adding the same number to top and bottom (e.g., thinking 1/3 = 2/4 by adding 1 to both).',
          whyIncorrect:
            'Adding shifts the proportion (1/3 is ~33%, while 2/4 is 50%). Only multiplying or dividing both by the same nonzero number preserves equivalence.',
        },
        practiceQuestions: [
          {
            type: 'application',
            level: 'application',
            prompt:
              'A recipe calls for 3/4 cup of milk, but you only have a 1/8-cup scoop. How many 1/8-cup scoops equal 3/4 cup?',
            options: ['4 scoops (4/8)', '6 scoops (6/8)', '5 scoops (5/8)', '3 scoops (3/8)'],
            correctIndex: 1,
            explanation:
              'Multiplying both 3 and 4 by 2 gives 6/8, so 6 scoops of 1/8 cup equal 3/4 cup.',
            optionFeedback: [
              '4/8 equals 1/2, which is less than 3/4. To turn fourths into eighths, multiply both 3 and 4 by 2.',
              '',
              'Notice you added 4 to the denominator (4 + 4 = 8), so adding 2 to the numerator does not preserve the ratio.',
              '3/8 is half of 3/4! Each 1/4 cup splits into two 1/8-cup scoops.',
            ],
          },
          {
            type: 'reasoning',
            level: 'misconception',
            prompt:
              'Why does 2/5 NOT equal 3/6 even though we added 1 to both numerator and denominator?',
            options: [
              'Because 3/6 equals 1/2, while 2/5 is less than 1/2',
              'Because you can only add 2, not 1',
              'Because 5 and 6 are odd and even',
              'Because fractions cannot have denominators over 5',
            ],
            correctIndex: 0,
            explanation:
              'Adding 1 to top and bottom changes the proportion. Equivalent fractions come from multiplying or dividing both parts by the same factor.',
            optionFeedback: [
              '',
              'Adding ANY nonzero number to both top and bottom changes the value—only multiplying or dividing preserves equivalence.',
              'Equivalent fractions can mix odd and even denominators (for example, 1/3 = 2/6).',
              'Denominators can be any nonzero whole number.',
            ],
          },
          {
            type: 'reasoning',
            level: 'transfer',
            prompt:
              'A class has 12 boys and 18 girls (30 students total). Which simplified fraction represents the girls in the class?',
            options: ['18/30', '3/5', '2/3', '3/2'],
            correctIndex: 1,
            explanation:
              '18/30 simplifies when you divide both 18 and 30 by 6, giving 3/5.',
            optionFeedback: [
              '18/30 is accurate, but not yet simplified! Divide both 18 and 30 by their common factor 6.',
              '',
              '2/3 compares 12 boys to 18 girls (12/18), not girls out of all 30 students.',
              '3/2 is greater than 1 whole, which is impossible for part of a class.',
            ],
          },
        ],
        masteryQuestion: {
          type: 'mastery',
          prompt: 'Which fraction is equivalent to 2/3?',
          options: ['4/5', '6/9', '3/6', '4/9'],
          correctIndex: 1,
          explanation:
            'Multiplying both numerator and denominator of 2/3 by 3 gives 6/9.',
        },
        adaptiveReteach: {
          title: 'Scale both parts together',
          alternativeFormat: 'interactive',
          explanation:
            'Each 1/4 cup splits into two 1/8-cup scoops. Since you need 3 quarter-cups, that is 3 × 2 = 6 eighth-cup scoops (6/8).',
        },
        remediation: {
          prerequisite: {
            causeLabel: 'Prerequisite: Scaling Both Parts by the Same Factor',
            explanation:
              'Multiplying a fraction by 2/2 or 3/3 multiplies by 1 in disguise. Whatever number you multiply the denominator by, multiply the numerator by that exact same number.',
            simplerExplanation:
              'Picture 1/2 of a bar. Cut each half in 2: you now have 2 shaded pieces out of 4 total pieces (1×2 / 2×2 = 2/4).',
            diagnosticQuestion: {
              type: 'application',
              prompt:
                'Multiply both the numerator and denominator of 1/2 by 3. Which equivalent fraction do you get?',
              options: ['3/6', '4/5', '3/2'],
              correctIndex: 0,
              explanation: '(1 × 3) / (2 × 3) = 3/6.',
            },
          },
          conceptual: {
            causeLabel: 'Concept Check: Why Adding Breaks Equivalence',
            explanation:
              'Adding the same number to top and bottom changes the proportion (e.g. 1/3 < 1/2, while 2/4 = 1/2). Only multiplying or dividing both parts by the same factor preserves value.',
            simplerExplanation:
              'If you have 1 out of 2 coins (50%) and add 1 to both (2/3 = 67%), the share grew! Multiplying (2/4 = 50%) keeps the share identical.',
            diagnosticQuestion: {
              type: 'reasoning',
              prompt:
                'Which operation turns 2/3 into an equivalent fraction without changing its value?',
              options: [
                'Add 2 to top and bottom (4/5)',
                'Multiply top and bottom by 2 (4/6)',
                'Multiply only the bottom by 2 (2/6)',
              ],
              correctIndex: 1,
              explanation:
                'Multiplying both 2 and 3 by 2 gives 4/6, which preserves the 2/3 proportion.',
            },
          },
        },
        revisionSummary:
          'Equivalent fractions represent the same amount; multiply or divide both numerator and denominator by the same nonzero number.',
      },
      {
        id: 'concept-3-comparing',
        title: '3. Comparing Proportions',
        objective:
          'Compare two fractions with different denominators using benchmarks like 1/2 or common denominators.',
        prerequisites: ['Equivalent fractions', 'Benchmarking against 1/2'],
        intuitiveIntro:
          'Imagine two basketball players: Maya made 3 out of 8 free throws, and Leo made 2 out of 3. Even though 3 is bigger than 2, Maya missed more than half her shots while Leo made more than half.',
        definitions: [
          {
            term: 'Benchmark Fraction',
            meaning: 'A familiar reference value like 0, 1/2, or 1 used to estimate and compare other fractions.',
          },
          {
            term: 'Common Denominator',
            meaning: 'A shared denominator that expresses two fractions using the same-sized pieces.',
          },
        ],
        rulesAndFormulas: [
          'If denominators match (a/d vs c/d), compare numerators directly.',
          'Compare to 1/2: a/b > 1/2 whenever 2 × a > b.',
        ],
        mathematicalReasoning:
          'A fraction’s size depends on both the number of pieces (numerator) and the size of each piece (determined by the denominator).',
        realWorldApplications: [
          'Comparing test scores or shooting percentages across different totals.',
          'Choosing which container is fuller when capacities are split differently.',
        ],
        textContent: {
          steps: [
            'Never compare numerators alone when the denominators differ—the piece sizes are different.',
            'Use 1/2 as a quick benchmark: compare each numerator to half of its denominator.',
            'If both fractions sit on the same side of 1/2, rewrite them with a common denominator so the piece sizes match.',
          ],
          workedExamples: [
            {
              title: 'Benchmarking Against 1/2',
              problem: 'Which is larger: 3/8 or 2/3?',
              solutionSteps: [
                'Half of 8 is 4, so 3/8 is less than 1/2.',
                'Half of 3 is 1.5, so 2/3 is greater than 1/2.',
                'Therefore, 2/3 > 3/8.',
              ],
            },
            {
              title: 'Common Denominator',
              problem: 'Which is larger: 3/4 or 5/6?',
              solutionSteps: [
                'Both are over 1/2, so convert to denominator 12.',
                '3/4 = 9/12 and 5/6 = 10/12.',
                'Since 10/12 > 9/12, 5/6 is larger.',
              ],
            },
          ],
        },
        visualContent: {
          caption: '3/8 stops before the halfway mark, while 2/3 passes it',
          diagramType: 'compare-bars',
        },
        audioContent: {
          script:
            'When two fractions have different bottom numbers, their pieces are different sizes, so comparing just the top numbers can fool you. Instead, use one half as a quick measuring stick. Ask yourself: is this fraction less than half, or more than half? For three eighths, half of eight is four, so three eighths is under half. For two thirds, half of three is one and a half, so two thirds is over half. Right away, you know two thirds is larger.',
          durationHint: '~25 sec',
        },
        interactiveContent: {
          prompt:
            'Slide to set 3/4 and compare it visually against the 1/2 reference bar.',
          type: 'proportion-slider',
          targetNumerator: 3,
          targetDenominator: 4,
        },
        misconception: {
          commonMistake:
            'Assuming a larger denominator always means a larger fraction (e.g., 3/8 > 2/3 because 8 > 3).',
          whyIncorrect:
            'A larger denominator means the whole is cut into smaller pieces. Eighths are much smaller than thirds.',
        },
        practiceQuestions: [
          {
            type: 'application',
            level: 'application',
            prompt:
              'Four students tracked how much of their book they read this week. Who read MORE than half (1/2) of their book?',
            options: [
              '2/5 of the book',
              '3/7 of the book',
              '5/8 of the book',
              '4/9 of the book',
            ],
            correctIndex: 2,
            explanation:
              'Half of 8 is 4, so 5/8 is greater than 4/8 (1/2). All other options are less than half.',
            optionFeedback: [
              'Half of 5 is 2.5, and 2 is less than 2.5, so 2/5 is under half.',
              'Half of 7 is 3.5, and 3 is less than 3.5, so 3/7 is under half.',
              '',
              'Half of 9 is 4.5, and 4 is less than 4.5, so 4/9 is under half.',
            ],
          },
          {
            type: 'reasoning',
            level: 'misconception',
            prompt:
              'Why is 1/3 larger than 1/5 even though 5 is greater than 3?',
            options: [
              'Because cutting a whole into 3 pieces makes bigger pieces than cutting it into 5',
              'Because odd numbers are smaller',
              'Because 1/3 has a smaller numerator',
              'It is not—1/5 is larger',
            ],
            correctIndex: 0,
            explanation:
              'Fewer cuts means larger individual pieces, so 1/3 > 1/5.',
            optionFeedback: [
              '',
              'Both 3 and 5 are odd! The size depends on how many pieces share the same whole.',
              'Both 1/3 and 1/5 have the same numerator (1).',
              'Think of sharing 1 pizza among 3 friends vs 5 friends—sharing among 3 gives bigger slices.',
            ],
          },
          {
            type: 'reasoning',
            level: 'transfer',
            prompt:
              'Which fraction sits strictly between 1/2 and 3/4?',
            options: ['2/5', '5/8', '4/5', '3/8'],
            correctIndex: 1,
            explanation:
              '1/2 = 4/8 and 3/4 = 6/8. Only 5/8 sits between 4/8 and 6/8.',
            optionFeedback: [
              '2/5 (40%) is less than 1/2 (50%).',
              '',
              '4/5 (80%) is greater than 3/4 (75%).',
              '3/8 (37.5%) is less than 1/2 (50%).',
            ],
          },
        ],
        masteryQuestion: {
          type: 'mastery',
          prompt: 'Which fraction is larger: 2/3 or 3/5?',
          options: ['3/5', '2/3', 'They are equal', 'Cannot be compared'],
          correctIndex: 1,
          explanation:
            'With common denominator 15: 2/3 = 10/15 and 3/5 = 9/15, so 2/3 is larger.',
        },
        adaptiveReteach: {
          title: 'Compare each numerator to half its denominator',
          alternativeFormat: 'visual',
          explanation:
            'Check each denominator: half of 5 is 2.5 (2 < 2.5), half of 7 is 3.5 (3 < 3.5), half of 9 is 4.5 (4 < 4.5). Only 5/8 has a numerator larger than half of 8 (4).',
        },
        remediation: {
          prerequisite: {
            causeLabel: 'Prerequisite: Benchmarking Against 1/2',
            explanation:
              'To check if a fraction is over or under 1/2, find half of its denominator. If the numerator is larger than half the denominator, the fraction is over 1/2.',
            simplerExplanation:
              'For 3/4: half of 4 is 2. Since 3 > 2, 3/4 is greater than 1/2. For 2/6: half of 6 is 3. Since 2 < 3, 2/6 is less than 1/2.',
            diagnosticQuestion: {
              type: 'application',
              prompt:
                'Using 1/2 as a benchmark, which fraction is LESS than 1/2?',
              options: ['4/6', '3/8', '5/8'],
              correctIndex: 1,
              explanation:
                'Half of 8 is 4, and 3 < 4, so 3/8 is less than 1/2.',
            },
          },
          conceptual: {
            causeLabel: 'Concept Check: Piece Size vs. Number of Cuts',
            explanation:
              'Cutting the same whole into more pieces makes each piece smaller. That is why 1/8 is smaller than 1/3, even though 8 > 3.',
            simplerExplanation:
              'Share 1 cake among 2 people (1/2) vs 10 people (1/10). More people means smaller slices!',
            diagnosticQuestion: {
              type: 'reasoning',
              prompt: 'Which unit fraction represents a LARGER slice of the same cake?',
              options: ['1/10', '1/4', 'They are the same size'],
              correctIndex: 1,
              explanation:
                'Splitting a cake into 4 pieces makes larger slices than splitting it into 10 pieces, so 1/4 > 1/10.',
            },
          },
        },
        revisionSummary:
          'Compare fractions by benchmarking against 1/2 or converting to a common denominator so piece sizes match.',
      },
    ],
  },
  {
    id: 'ratios-rates-102',
    title: 'Ratios & Unit Rates',
    subject: 'Mathematics',
    gradeLevel: 'Grades 6–8',
    estimatedMinutes: 10,
    description:
      'Learn how ratios compare two quantities and how unit rates make everyday comparisons—like speed and pricing—effortless.',
    prerequisites: ['Multiplication and division', 'Simplifying fractions'],
    unitRevisionPoints: [
      'A ratio compares two quantities in order (a:b is not the same as b:a).',
      'Divide both quantities by their greatest common factor to simplify a ratio.',
      'A unit rate scales the second quantity to 1 (e.g., miles per 1 hour, cost per 1 item).',
    ],
    concepts: [
      {
        id: 'ratio-1-basics',
        title: '1. Writing & Scaling Ratios',
        objective:
          'Write a ratio in the correct order and scale it up or down while keeping the relationship intact.',
        prerequisites: ['Multiplication facts'],
        intuitiveIntro:
          'When making lemonade, 1 cup of lemon juice to 4 cups of water tastes balanced. If you double the batch, you need 2 cups of lemon juice to 8 cups of water so the flavor stays identical.',
        definitions: [
          {
            term: 'Ratio',
            meaning: 'An ordered comparison of two quantities, written a:b or "a to b".',
          },
          {
            term: 'Equivalent Ratios',
            meaning: 'Ratios that express the same relationship when both quantities are scaled by the same factor.',
          },
        ],
        rulesAndFormulas: [
          'a:b is equivalent to (a × k):(b × k) for any k > 0.',
          'Order matters: a:b ≠ b:a unless a = b.',
        ],
        mathematicalReasoning:
          'Scaling both quantities by the same multiplier preserves the multiplicative relationship between them.',
        realWorldApplications: [
          'Mixing paint colors, concrete, or drink concentrates.',
          'Maintaining screen aspect ratios (e.g., 16:9) when resizing images.',
        ],
        textContent: {
          steps: [
            'A ratio compares two quantities in a specific order (e.g., lemon : water = 1:4).',
            'Multiply or divide both numbers in the ratio by the same nonzero number to make an equivalent ratio.',
            'Never swap the order of the numbers—1:4 (sour) is very different from 4:1.',
          ],
          workedExamples: [
            {
              title: 'Scaling a Recipe',
              problem: 'A smoothie uses 2 bananas for every 3 strawberries. How many strawberries for 6 bananas?',
              solutionSteps: [
                '2 bananas × 3 = 6 bananas.',
                'Scale strawberries by the same factor: 3 × 3 = 9.',
                'Result: 6:9.',
              ],
            },
          ],
        },
        visualContent: {
          caption: 'Ratio 1:4 (1 part accent to 4 parts base)',
          diagramType: 'ratio-grid',
        },
        audioContent: {
          script:
            'A ratio tells you how two amounts relate to each other—like one scoop of cocoa for every three cups of milk. The order matters: if the question asks for cocoa to milk, cocoa comes first. To make a bigger batch without changing the taste, multiply both numbers by the same amount.',
          durationHint: '~18 sec',
        },
        interactiveContent: {
          prompt: 'Set the slider to 2 parts out of 5 to represent a 2:3 part-to-part split of 5 total items.',
          type: 'ratio-explorer',
          targetNumerator: 2,
          targetDenominator: 5,
        },
        misconception: {
          commonMistake: 'Reversing the order of the ratio (writing 4:1 instead of 1:4).',
          whyIncorrect:
            'Order defines which quantity belongs to which label in the comparison.',
        },
        practiceQuestions: [
          {
            type: 'application',
            prompt:
              'A classroom has 4 laptops for every 12 students. What is the simplified ratio of laptops to students?',
            options: ['1:3', '3:1', '4:8', '1:4'],
            correctIndex: 0,
            explanation: 'Dividing both 4 and 12 by 4 gives 1:3.',
          },
          {
            type: 'reasoning',
            prompt:
              'Why is a 2:3 ratio NOT the same as 3:2 even though both use the same numbers?',
            options: [
              'Because ratio order defines which quantity belongs to which label',
              'Because 3:2 is always larger than 1',
              'Because ratios can only be written with 1 on the left',
              'They actually are the same ratio',
            ],
            correctIndex: 0,
            explanation:
              'Order matters in a ratio: 2 cups of sugar to 3 cups of flour is very different from 3 cups of sugar to 2 cups of flour.',
          },
        ],
        masteryQuestion: {
          type: 'mastery',
          prompt:
            'A paint mix uses 3 parts blue to 2 parts yellow. If you use 9 parts blue, how many parts yellow do you need?',
          options: ['4', '5', '6', '8'],
          correctIndex: 2,
          explanation: '3 × 3 = 9 blue, so 2 × 3 = 6 yellow.',
        },
        adaptiveReteach: {
          title: 'Keep the multiplier identical',
          alternativeFormat: 'text',
          explanation:
            'Think of batches: 9 parts blue is 3 batches of 3. So you also need 3 batches of 2 parts yellow = 6 parts.',
        },
        revisionSummary:
          'Ratios compare two quantities in order; scale both sides by the same factor to keep the relationship equivalent.',
      },
      {
        id: 'ratio-2-unit-rates',
        title: '2. Unit Rates in Everyday Life',
        objective:
          'Calculate a unit rate by dividing both quantities so the second quantity equals 1, and use it to compare deals or speeds.',
        prerequisites: ['Writing & scaling ratios', 'Division'],
        intuitiveIntro:
          'At the grocery store, Pack A has 4 granola bars for $6, and Pack B has 6 granola bars for $8. Finding the price for 1 bar lets you see immediately which pack is the better deal.',
        definitions: [
          {
            term: 'Rate',
            meaning: 'A ratio comparing two quantities with different units (e.g., dollars and bars, miles and hours).',
          },
          {
            term: 'Unit Rate',
            meaning: 'A rate expressed per 1 unit of the second quantity (e.g., $1.50 per 1 bar).',
          },
        ],
        rulesAndFormulas: [
          'Unit Rate = (First quantity) ÷ (Second quantity)',
          'Total = (Unit Rate) × (Number of units)',
        ],
        mathematicalReasoning:
          'Dividing by the second quantity scales the denominator to 1, creating a fair common baseline for comparison.',
        realWorldApplications: [
          'Comparing unit prices at a supermarket ($/oz or $/item).',
          'Calculating travel speed (km/h) or typing speed (words/min).',
        ],
        textContent: {
          steps: [
            'A unit rate is a ratio where the second quantity is scaled down to 1 (e.g., cost per 1 item, miles per 1 hour).',
            'Divide the first quantity by the second quantity to find the amount for 1 unit.',
            'Once both options are expressed "per 1 unit", compare the numbers directly.',
          ],
          workedExamples: [
            {
              title: 'Comparing Store Prices',
              problem: 'Is 4 bars for $6 or 6 bars for $8 cheaper per bar?',
              solutionSteps: [
                'Pack A: $6 ÷ 4 bars = $1.50 per bar.',
                'Pack B: $8 ÷ 6 bars ≈ $1.33 per bar.',
                'Pack B is cheaper per bar.',
              ],
            },
            {
              title: 'Travel Speed',
              problem: 'A cyclist rides 36 miles in 3 hours. What is the unit rate?',
              solutionSteps: [
                'Divide distance by hours: 36 ÷ 3 = 12.',
                'Unit rate = 12 miles per 1 hour (12 mph).',
              ],
            },
          ],
        },
        visualContent: {
          caption: 'Splitting $6 equally across 4 bars gives $1.50 per 1 bar',
          diagramType: 'unit-rate',
        },
        audioContent: {
          script:
            'A unit rate simply means finding out how much for just one. If you pay six dollars for four notebooks, divide six by four to get one dollar and fifty cents per notebook. Once you know the price for one, comparing any two packs—no matter how many items are inside—becomes effortless.',
          durationHint: '~19 sec',
        },
        interactiveContent: {
          prompt:
            'Set the slider to 3 items out of 4 to see how total cost scales with each single unit ($1.50 per item).',
          type: 'ratio-explorer',
          targetNumerator: 3,
          targetDenominator: 4,
        },
        misconception: {
          commonMistake:
            'Dividing in the wrong order (e.g., 4 bars ÷ $6 = 0.67 instead of $6 ÷ 4 bars = $1.50).',
          whyIncorrect:
            'To find cost per 1 bar, always divide cost by the number of bars.',
        },
        practiceQuestions: [
          {
            type: 'application',
            prompt:
              'A train travels 180 kilometers in 3 hours at a steady speed. What is its unit rate in kilometers per hour?',
            options: ['50 km/h', '60 km/h', '90 km/h', '540 km/h'],
            correctIndex: 1,
            explanation: '180 km ÷ 3 hours = 60 km per 1 hour.',
          },
          {
            type: 'reasoning',
            prompt:
              'Why is a unit rate helpful when comparing a 5-pack of pens for $4.00 and an 8-pack for $6.00?',
            options: [
              'It puts both prices on a "per 1 pen" basis so you can compare fairly',
              'It always makes the larger pack cheaper',
              'It removes the need for division',
              'It turns dollars into percentages',
            ],
            correctIndex: 0,
            explanation:
              'Converting both to cost per 1 pen ($0.80 vs $0.75) lets you compare directly.',
          },
        ],
        masteryQuestion: {
          type: 'mastery',
          prompt:
            'Store A sells 5 apples for $3.00. Store B sells 8 apples for $4.40. Which store has the lower price per apple?',
          options: [
            'Store A ($0.60/apple)',
            'Store B ($0.55/apple)',
            'Both cost the same',
            'Cannot be determined',
          ],
          correctIndex: 1,
          explanation:
            'Store A is $3.00 ÷ 5 = $0.60 per apple. Store B is $4.40 ÷ 8 = $0.55 per apple, so Store B is cheaper.',
        },
        adaptiveReteach: {
          title: 'Divide total cost by item count',
          alternativeFormat: 'visual',
          explanation:
            'Share the total cost equally among the items: $3.00 split 5 ways is $0.60 each, while $4.40 split 8 ways is $0.55 each.',
        },
        revisionSummary:
          'A unit rate scales the second quantity to 1 by dividing (e.g., total cost ÷ number of items).',
      },
    ],
  },
];
