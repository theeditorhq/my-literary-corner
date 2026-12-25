
/* ==========================================
   MY LITERARY CORNER — GAME ENGINE
   Six games. Five rounds. Fresh replay.
========================================== */

const GAME_DATA = {
  verdict: [
    {
      title: "The Overrated Novel",
      story: "A bestselling novel receives endless praise, but readers complain that its plot moves slowly and its ending disappoints.",
      detail: "CHARGES: Excessive hype · Weak pacing · Unsatisfying conclusion",
      question: "Is the novel guilty of being overrated?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["THE JURY HAS SPOKEN. The hype has officially been put on trial.", "ACQUITTED! Perhaps the critics expected too much."]
    },
    {
      title: "The Unforgivable Ending",
      story: "An author spends 400 pages developing a beautiful story, only to end it with an unexpected and controversial twist.",
      detail: "CHARGES: Emotional distress · Unresolved questions · Reader betrayal",
      question: "Should authors be held accountable for endings?",
      options: ["ABSOLUTELY", "ARTISTIC FREEDOM"],
      responses: ["The prosecution rests. Readers deserve closure!", "The defence wins. Not every story owes us a comfortable ending."]
    },
    {
      title: "The Hyped Debut",
      story: "A debut author receives enormous publicity. The novel is enjoyable, but readers argue that the marketing promised more than the story delivered.",
      detail: "CHARGES: Excessive promotion · Inflated expectations",
      question: "Is the book guilty?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["GUILTY! The marketing department has some explaining to do.", "NOT GUILTY! A book should be judged on its own merits."]
    },
    {
      title: "The Difficult Protagonist",
      story: "A novel follows a selfish, frustrating protagonist whose decisions repeatedly make readers question their loyalty.",
      detail: "CHARGES: Questionable decisions · Unlikable behaviour",
      question: "Does an unlikable protagonist ruin a book?",
      options: ["YES", "NOT AT ALL"],
      responses: ["The jury finds the protagonist guilty of testing everyone's patience.", "Acquitted! Complicated characters make interesting stories."]
    },
    {
      title: "The Slow Burn",
      story: "A novel spends most of its pages developing its characters and setting before its central conflict becomes clear.",
      detail: "CHARGES: Slow pacing · Delayed action",
      question: "Is slow storytelling a literary crime?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["The court agrees. Sometimes a story needs to get moving!", "Not guilty. Atmosphere and character development count too."]
    },
    {
      title: "The Unnecessary Sequel",
      story: "An author releases a sequel years after a novel's original ending, reopening a story readers considered complete.",
      detail: "CHARGES: Unnecessary continuation · Destroyed nostalgia",
      question: "Should some stories be left alone?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["Some stories deserve to remain finished!", "A good sequel can give a story new life."]
    },
    {
      title: "The Predictable Twist",
      story: "A mystery novel builds towards a dramatic revelation, but attentive readers identify the culprit halfway through.",
      detail: "CHARGES: Predictable plotting · Weak suspense",
      question: "Is a predictable twist a literary failure?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["The mystery has failed to surprise its jury!", "A good story can still be enjoyable when you know the answer."]
    },
    {
      title: "The Absent Protagonist",
      story: "A novel introduces a fascinating supporting character who gradually becomes more interesting than the main character.",
      detail: "CHARGES: Weak central character · Stolen spotlight",
      question: "Has the author chosen the wrong protagonist?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: ["The supporting character deserves their own book!", "Sometimes the strongest stories have surprising centres."]
    },
    {
      title: "The Unfinished Series",
      story: "A popular fantasy series remains unfinished years after its latest instalment, leaving readers waiting for answers.",
      detail: "CHARGES: Delayed conclusion · Unanswered questions",
      question: "Do readers deserve a completed series?",
      options: ["ABSOLUTELY", "ARTISTIC FREEDOM"],
      responses: ["The readers demand closure!", "An author controls their own creative journey."]
    },
    {
      title: "The Book-to-Film Debate",
      story: "A film adaptation changes several major events from its source novel but receives excellent reviews.",
      detail: "CHARGES: Altered characters · Missing scenes",
      question: "Should adaptations remain faithful to their books?",
      options: ["YES", "NOT NECESSARILY"],
      responses: ["The book deserves respect!", "A film should also work as its own artistic creation."]
    }
  ,
    {
      "title": "The Borrowed Voice",
      "story": "A narrator tells the story confidently, but later chapters reveal key details were deliberately omitted.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Can a narrator's dishonesty improve a story?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Rushed Romance",
      "story": "Two characters fall in love after only a few conversations, leaving readers unconvinced.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Has the author earned this romance?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Forgotten Plotline",
      "story": "A novel introduces an intriguing mystery, then barely mentions it again.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Should every major plotline receive an ending?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Perfect Hero",
      "story": "The protagonist is kind, clever and successful at almost everything, with few flaws.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Does a hero need serious flaws?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Dramatic Misunderstanding",
      "story": "A major conflict could be solved by one honest conversation, but the characters keep avoiding it.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Is this a legitimate plot device?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Open Ending",
      "story": "The final chapter leaves a central question unanswered and asks readers to decide what happened.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Is an open ending satisfying?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Pointless Prologue",
      "story": "A novel begins with a dramatic scene that has little connection to the main story until much later.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Should a prologue earn its place?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Convenient Coincidence",
      "story": "A character escapes a difficult situation because of an unlikely coincidence.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Can coincidence rescue a plot?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Unnecessary Love Triangle",
      "story": "A romantic rivalry distracts from a novel's central conflict.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Does this story need a love triangle?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The One-Dimensional Villain",
      "story": "The antagonist is cruel for no clear reason and has no understandable motivation.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Should villains have understandable motives?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Flashback Problem",
      "story": "A novel repeatedly interrupts its present-day story to explain events from years earlier.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Are frequent flashbacks a problem?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Unreliable Memory",
      "story": "A character remembers the same event differently each time it is discussed.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Is this clever storytelling or confusing writing?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Sudden Personality Change",
      "story": "A beloved character behaves completely differently near the end, with little explanation.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Has the character arc been mishandled?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Excessive Description",
      "story": "Several pages describe a room before the characters finally speak.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Can description become too much?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Forgotten Consequence",
      "story": "A character makes a major mistake, but the story moves on without showing its effects.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Should stories show the consequences of big choices?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Sequel Switch",
      "story": "A sequel changes tone so dramatically that it feels like a different series.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Should a sequel preserve the original tone?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Symbolism Overload",
      "story": "Ordinary objects receive repeated symbolic meaning until every detail feels like a clue.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Can a story have too much symbolism?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Unanswered Question",
      "story": "A novel raises fascinating questions but deliberately resolves only one.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Must a novel answer every question it raises?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Multiple Perspectives",
      "story": "A story switches between many narrators, each revealing a different version of events.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Do multiple narrators strengthen a novel?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    },
    {
      "title": "The Emotional Shortcut",
      "story": "A novel expects readers to grieve for a character they barely had time to know.",
      "detail": "CHARGES: Reader expectations · Storytelling choices",
      "question": "Can a story demand emotion before earning it?",
      "options": [
        "GUILTY",
        "NOT GUILTY"
      ],
      "responses": [
        "The prosecution rests. The story needed a stronger choice.",
        "The defence wins. There is a case to be made for creative freedom."
      ]
    }
],

  tbr: [
    {
      prompt: "Which story would make you pick up a book immediately?",
      options: [
        { label: "A family secret that changes everything.", tags: ["character", "emotional", "mystery"] },
        { label: "A puzzle, a disappearance or a clever twist.", tags: ["mystery", "fast"] },
        { label: "A life unfolding against a real historical moment.", tags: ["historical", "social", "emotional"] },
        { label: "A completely different world with its own rules.", tags: ["fantasy", "adventure"] },
        { label: "An ordinary person navigating a complicated life.", tags: ["contemporary", "character", "social"] }
      ]
    },
    {
      prompt: "What do you most want from a book?",
      options: [
        { label: "Characters who feel like real people.", tags: ["character", "emotional"] },
        { label: "Suspense that makes 'one more chapter' impossible.", tags: ["mystery", "fast"] },
        { label: "A story that makes me think about society and the world.", tags: ["social", "historical"] },
        { label: "An escape into somewhere extraordinary.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Choose your ideal reading pace.",
      options: [
        { label: "Slow and immersive — let me settle into the world.", tags: ["reflective", "character"] },
        { label: "Quick and gripping — keep the pages turning.", tags: ["fast", "mystery", "adventure"] },
        { label: "Balanced — give me feeling and forward movement.", tags: ["emotional", "character", "contemporary"] }
      ]
    },
    {
      prompt: "Which kind of story-world would you most like to enter?",
      options: [
        { label: "A recognisable modern world with complicated lives and relationships.", tags: ["contemporary", "character", "social"] },
        { label: "A family story stretching across generations and history.", tags: ["historical", "emotional", "social", "reflective"] },
        { label: "A modern world where ancient mythology and the extraordinary are real.", tags: ["fantasy", "adventure", "fast"] },
        { label: "Any setting, as long as the characters stay with me.", tags: ["character", "emotional"] }
      ]
    },
    {
      prompt: "What kind of ending stays with you?",
      options: [
        { label: "One that leaves me emotionally invested.", tags: ["emotional", "character"] },
        { label: "One I genuinely did not see coming.", tags: ["mystery", "fast"] },
        { label: "One that gives me something to think about.", tags: ["social", "reflective", "historical"] },
        { label: "One that makes me wish I could stay in that world.", tags: ["fantasy", "adventure"] }
      ]
    }
    ,{
      prompt: "A book has room for only one of these. What would you choose?",
      options: [
        { label: "A complicated family with years of history.", tags: ["character", "emotional", "contemporary"] },
        { label: "A secret that changes how every earlier scene feels.", tags: ["mystery", "fast"] },
        { label: "A vivid portrait of a place and its people.", tags: ["historical", "social", "reflective"] },
        { label: "A world I have never encountered before.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Which opening would pull you in fastest?",
      options: [
        { label: "A letter arrives that should never have existed.", tags: ["mystery", "fast"] },
        { label: "A family gathers, and old tensions surface.", tags: ["character", "emotional"] },
        { label: "A new world is introduced with strange rules.", tags: ["fantasy", "adventure"] },
        { label: "A young person faces a life-changing decision.", tags: ["contemporary", "social", "character"] }
      ]
    },
    {
      prompt: "What would you most enjoy unpacking after finishing a novel?",
      options: [
        { label: "How identity, migration or belonging shaped a character's life.", tags: ["contemporary", "character", "social", "reflective"] },
        { label: "How family history echoes across generations.", tags: ["historical", "character", "emotional", "reflective"] },
        { label: "How mythology, legends or a hidden world shape the adventure.", tags: ["fantasy", "adventure", "fast"] },
        { label: "How love, loyalty and difficult relationships shape people's choices.", tags: ["character", "emotional", "contemporary"] }
      ]
    },
    {
      prompt: "Pick the kind of atmosphere you want from your next read.",
      options: [
        { label: "Intimate, emotional and full of complicated relationships.", tags: ["emotional", "character"] },
        { label: "Tense, intriguing and full of unanswered questions.", tags: ["mystery", "fast"] },
        { label: "Richly detailed, with a strong sense of time and place.", tags: ["historical", "reflective"] },
        { label: "Wonder-filled, adventurous and far from ordinary life.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Whose journey would you be most interested in following?",
      options: [
        { label: "Someone negotiating identity, love and the pull of home.", tags: ["contemporary", "character", "social", "emotional"] },
        { label: "Someone uncovering the secrets and consequences of their family's past.", tags: ["historical", "mystery", "character", "reflective"] },
        { label: "Someone discovering an extraordinary heritage and being drawn into a quest.", tags: ["fantasy", "adventure", "fast", "character"] },
        { label: "Someone navigating a complicated relationship and learning where to draw the line.", tags: ["contemporary", "character", "emotional", "reflective"] }
      ]
    },
    {
      prompt: "How do you feel about a book that raises difficult questions?",
      options: [
        { label: "Love it. Give me something to think about.", tags: ["social", "reflective"] },
        { label: "Yes, especially through believable characters.", tags: ["character", "emotional"] },
        { label: "Only if the plot stays gripping.", tags: ["fast", "mystery"] },
        { label: "I usually want a break from everyday problems.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Choose a story ingredient you rarely get tired of.",
      options: [
        { label: "Friendships and relationships that evolve.", tags: ["character", "emotional", "contemporary"] },
        { label: "Hidden motives and unexpected revelations.", tags: ["mystery", "fast"] },
        { label: "A fascinating period in the past.", tags: ["historical", "social"] },
        { label: "A journey into the unknown.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "What would make you recommend a book to someone?",
      options: [
        { label: "I became deeply attached to the characters.", tags: ["character", "emotional"] },
        { label: "I could not stop turning the pages.", tags: ["fast", "mystery"] },
        { label: "It changed how I saw an issue or a moment in history.", tags: ["social", "historical", "reflective"] },
        { label: "I wanted to live in its world a little longer.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Which reading experience sounds most appealing right now?",
      options: [
        { label: "A thoughtful story I can take slowly.", tags: ["reflective", "character"] },
        { label: "A gripping read I can finish in a few sittings.", tags: ["fast", "mystery"] },
        { label: "A moving story grounded in real life.", tags: ["emotional", "contemporary", "social"] },
        { label: "A sweeping adventure with room to explore.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Choose the kind of discovery you enjoy most in fiction.",
      options: [
        { label: "Understanding why a character became who they are.", tags: ["character", "reflective"] },
        { label: "Learning what really happened beneath the surface.", tags: ["mystery", "fast"] },
        { label: "Seeing a familiar part of history from a new angle.", tags: ["historical", "social"] },
        { label: "Finding out what is possible in an unfamiliar world.", tags: ["fantasy", "adventure"] }
      ]
    }  ,
    {
      "prompt": "Which conflict would hold your attention?",
      "options": [
        {
          "label": "A family divided by old choices.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "A mystery nobody can solve.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "A community challenging an unfair system.",
          "tags": [
            "social",
            "historical"
          ]
        },
        {
          "label": "A hero facing an impossible quest.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "What makes a fictional world feel alive?",
      "options": [
        {
          "label": "Believable relationships and distinct voices.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "Clues hidden in ordinary details.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "Customs, politics and a vivid sense of place.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "Unusual creatures and imaginative rules.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "What would you rather uncover?",
      "options": [
        {
          "label": "Why a family stopped speaking years ago.",
          "tags": [
            "character",
            "mystery"
          ]
        },
        {
          "label": "Who has been telling the truth.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "How the past shaped a generation.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "What lies beyond a map's edge.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Which book-club conversation sounds best?",
      "options": [
        {
          "label": "Whether a character made the right choice.",
          "tags": [
            "character",
            "reflective"
          ]
        },
        {
          "label": "How the author hid the big reveal.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "The real-world issues behind the story.",
          "tags": [
            "social",
            "historical"
          ]
        },
        {
          "label": "The possibilities of its imagined world.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Pick a narrative journey.",
      "options": [
        {
          "label": "A relationship changing over many years.",
          "tags": [
            "character",
            "emotional",
            "reflective"
          ]
        },
        {
          "label": "A race to discover the truth.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "A life shaped by a turning point in history.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "A journey into a strange new land.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "What kind of tension do you enjoy?",
      "options": [
        {
          "label": "Unspoken feelings between people.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "A secret that could unravel everything.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "A society on the brink of change.",
          "tags": [
            "social",
            "historical"
          ]
        },
        {
          "label": "A dangerous challenge in an unfamiliar world.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Which setting would you explore?",
      "options": [
        {
          "label": "A modern city full of intersecting lives.",
          "tags": [
            "contemporary",
            "character"
          ]
        },
        {
          "label": "A town during a defining historical moment.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "A kingdom with strange traditions.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        },
        {
          "label": "A quiet place hiding a complicated past.",
          "tags": [
            "mystery",
            "reflective"
          ]
        }
      ]
    },
    {
      "prompt": "What makes a protagonist memorable?",
      "options": [
        {
          "label": "Their contradictions and inner life.",
          "tags": [
            "character",
            "reflective"
          ]
        },
        {
          "label": "Their sharp mind and determination.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "How they respond to injustice.",
          "tags": [
            "social",
            "emotional"
          ]
        },
        {
          "label": "Their courage in the unknown.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Choose your ideal chapter-ending feeling.",
      "options": [
        {
          "label": "I understand this character more.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "I need to know what happens next.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "That gives me something to consider.",
          "tags": [
            "social",
            "reflective"
          ]
        },
        {
          "label": "I want to explore this world further.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Which set of themes sounds most compelling?",
      "options": [
        { "label": "Migration, race, identity and the meaning of home.", "tags": ["contemporary", "character", "social", "reflective"] },
        { "label": "Generational memory, family legacy and the weight of history.", "tags": ["historical", "emotional", "social", "reflective"] },
        { "label": "Mythology, destiny, friendship and finding where you belong.", "tags": ["fantasy", "adventure", "character"] },
        { "label": "Love, family patterns, personal boundaries and difficult choices.", "tags": ["contemporary", "character", "emotional", "reflective"] }
      ]
    },
    {
      "prompt": "What storytelling do you prefer?",
      "options": [
        {
          "label": "Intimate and character-focused.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "Layered, with clues that connect.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "Wide-ranging, with a historical backdrop.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "Imaginative, with room for wonder.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Choose a bookish promise.",
      "options": [
        {
          "label": "You'll care deeply about the people.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "Nothing is as it first appears.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "You'll see an issue in a new light.",
          "tags": [
            "social",
            "reflective"
          ]
        },
        {
          "label": "You'll be transported somewhere extraordinary.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "What would you forgive a novel for?",
      "options": [
        {
          "label": "A slow start if the characters are excellent.",
          "tags": [
            "character",
            "reflective"
          ]
        },
        {
          "label": "A complicated plot if the reveal is worth it.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "A challenging subject if it feels meaningful.",
          "tags": [
            "social",
            "historical"
          ]
        },
        {
          "label": "A strange beginning if the world is compelling.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    },
    {
      "prompt": "Which relationship dynamic would keep you turning pages?",
      "options": [
        { "label": "A family bond shaped by secrets, history and old wounds.", "tags": ["character", "emotional", "historical"] },
        { "label": "Two people separated by distance, circumstance or changing identities.", "tags": ["contemporary", "character", "emotional", "social"] },
        { "label": "Friends who become an unlikely team on an extraordinary quest.", "tags": ["fantasy", "adventure", "character", "fast"] },
        { "label": "A complicated romance where affection and personal boundaries collide.", "tags": ["contemporary", "character", "emotional", "reflective"] }
      ]
    },
    {
      "prompt": "Which story would you tell a friend about?",
      "options": [
        {
          "label": "A family saga that felt incredibly real.",
          "tags": [
            "character",
            "emotional"
          ]
        },
        {
          "label": "A twist-filled mystery I couldn't put down.",
          "tags": [
            "mystery",
            "fast"
          ]
        },
        {
          "label": "A powerful story rooted in history.",
          "tags": [
            "historical",
            "social"
          ]
        },
        {
          "label": "An imaginative adventure I escaped into.",
          "tags": [
            "fantasy",
            "adventure"
          ]
        }
      ]
    }
    ,
    {
      prompt: "Which setting would you most like to spend time in?",
      options: [
        { label: "A present-day city full of intersecting lives.", tags: ["contemporary", "character", "social"] },
        { label: "A place shaped by a defining moment in history.", tags: ["historical", "social", "reflective"] },
        { label: "A hidden world with rules waiting to be discovered.", tags: ["fantasy", "adventure"] },
        { label: "A familiar place hiding an unsettling secret.", tags: ["mystery", "fast", "contemporary"] }
      ]
    },
    {
      prompt: "What kind of complexity do you enjoy?",
      options: [
        { label: "Messy relationships and characters with contradictions.", tags: ["character", "emotional", "reflective"] },
        { label: "A plot that makes me connect clues and rethink details.", tags: ["mystery", "fast"] },
        { label: "Big social questions explored through individual lives.", tags: ["social", "historical", "reflective"] },
        { label: "An imaginative world with its own history and mythology.", tags: ["fantasy", "adventure", "reflective"] }
      ]
    },
    {
      prompt: "Which character journey sounds most rewarding?",
      options: [
        { label: "Someone finding their voice and sense of belonging.", tags: ["contemporary", "character", "social", "emotional"] },
        { label: "Someone uncovering a truth their family kept hidden.", tags: ["mystery", "character", "emotional"] },
        { label: "Someone discovering a legacy that changes their future.", tags: ["historical", "character", "adventure"] },
        { label: "Someone learning who they are while facing an extraordinary quest.", tags: ["fantasy", "adventure", "character"] }
      ]
    },
    {
      prompt: "What would make a book-club discussion especially good?",
      options: [
        { label: "Debating the characters' choices and relationships.", tags: ["character", "emotional", "reflective"] },
        { label: "Comparing theories about what really happened.", tags: ["mystery", "fast"] },
        { label: "Discussing history, identity and social change.", tags: ["historical", "social", "reflective"] },
        { label: "Exploring the world, its rules and its possibilities.", tags: ["fantasy", "adventure"] }
      ]
    },
    {
      prompt: "Choose the after-reading feeling you want most.",
      options: [
        { label: "I miss these characters already.", tags: ["character", "emotional"] },
        { label: "I need to go back and notice what I missed.", tags: ["mystery", "reflective"] },
        { label: "I see a part of the world differently now.", tags: ["social", "historical", "reflective"] },
        { label: "I wish I could continue exploring that world.", tags: ["fantasy", "adventure"] }
      ]
    }
],

  blind: [
    {
      title: "A Story of Two Worlds",
      description: "Two people from very different backgrounds form an unexpected friendship during a period of political change.",
      hint: "Historical fiction · Friendship · Society",
      reveal: "Your mystery book belongs to the world of historical and social fiction."
    },
    {
      title: "The Missing Letters",
      description: "A young woman discovers a collection of letters that slowly changes everything she knows about her family.",
      hint: "Family secrets · Mystery · The past",
      reveal: "You have entered the territory of family mysteries and literary suspense."
    },
    {
      title: "The Long Journey",
      description: "A young person leaves home in search of opportunity and must reconsider their identity along the way.",
      hint: "Coming of age · Identity · Migration",
      reveal: "A coming-of-age story with questions about identity and belonging."
    },
    {
      title: "The Forgotten Village",
      description: "An outsider arrives in a quiet village and discovers that its residents share a secret.",
      hint: "Atmospheric fiction · Mystery · Community",
      reveal: "Your mystery book sounds like atmospheric literary fiction."
    },
    {
      title: "The Final Summer",
      description: "A group of friends spend one summer together before their lives take very different directions.",
      hint: "Friendship · Growing up · Nostalgia",
      reveal: "A coming-of-age story about friendship and change."
    },
    {
      title: "The Distant Shore",
      description: "A family relocates to a coastal town where an unexpected friendship changes their understanding of home.",
      hint: "Family · Belonging · New beginnings",
      reveal: "A story about finding home in unexpected places."
    },
    {
      title: "The Unspoken Agreement",
      description: "A group of friends make a promise in childhood, but adulthood tests whether they can honour it.",
      hint: "Friendship · Loyalty · Growing up",
      reveal: "A character-driven story about promises and friendship."
    },
    {
      title: "The Quiet Revolution",
      description: "An ordinary community gradually challenges traditions that have shaped its identity for generations.",
      hint: "Social change · Community · Identity",
      reveal: "A socially conscious story about change and belonging."
    },
    {
      title: "A Thousand Tomorrows",
      description: "A young woman must reconsider her carefully planned future after an unexpected family discovery.",
      hint: "Family · Ambition · Personal growth",
      reveal: "An emotional story about ambition and family."
    },
    {
      title: "The Empty House",
      description: "After inheriting an unfamiliar property, a young man discovers stories about the people who once lived there.",
      hint: "History · Mystery · Memory",
      reveal: "A mystery rooted in memory and the past."
    }
  ,
    {
      "title": "The House of Names",
      "description": "A family returns to an ancestral home, where old stories and long-kept tensions surface.",
      "hint": "Family drama · Memory · Secrets",
      "reveal": "A layered story about the past shaping the present."
    },
    {
      "title": "The Last Train North",
      "description": "A traveller boards a train and realises every passenger seems connected to one missing person.",
      "hint": "Mystery · Suspense · Hidden connections",
      "reveal": "A mystery built around clues and hidden connections."
    },
    {
      "title": "The Mapmaker's Daughter",
      "description": "A young cartographer inherits unfinished maps pointing towards places erased from official records.",
      "hint": "Adventure · History · Discovery",
      "reveal": "An adventure about discovery and the stories we overlook."
    },
    {
      "title": "A City of Small Promises",
      "description": "Neighbours struggle to protect their community in a rapidly changing city.",
      "hint": "Contemporary fiction · Community · Change",
      "reveal": "A character-led story about community and belonging."
    },
    {
      "title": "The Winter Archive",
      "description": "A student finds a diary that challenges the accepted account of a local historical event.",
      "hint": "Family drama · Memory · Secrets",
      "reveal": "A layered story about the past shaping the present."
    },
    {
      "title": "The Orchard at the Edge",
      "description": "A newcomer takes a job at a remote orchard where workers share an unspoken history.",
      "hint": "Mystery · Suspense · Hidden connections",
      "reveal": "A mystery built around clues and hidden connections."
    },
    {
      "title": "The Glass Kingdom",
      "description": "An apprentice discovers that the kingdom's most valuable invention has a dangerous secret.",
      "hint": "Adventure · History · Discovery",
      "reveal": "An adventure about discovery and the stories we overlook."
    },
    {
      "title": "The Names We Carry",
      "description": "Two cousins discover how differently they understand the same family past.",
      "hint": "Contemporary fiction · Community · Change",
      "reveal": "A character-led story about community and belonging."
    },
    {
      "title": "The Unfinished Portrait",
      "description": "An art student completes a portrait, but everyone connected to it remembers the subject differently.",
      "hint": "Family drama · Memory · Secrets",
      "reveal": "A layered story about the past shaping the present."
    },
    {
      "title": "The Island of Borrowed Time",
      "description": "Visitors arrive on an island where the locals measure time in an unusual way.",
      "hint": "Mystery · Suspense · Hidden connections",
      "reveal": "A mystery built around clues and hidden connections."
    },
    {
      "title": "Letters from the Blue Room",
      "description": "Unsent letters connect strangers who lived in the same building decades apart.",
      "hint": "Adventure · History · Discovery",
      "reveal": "An adventure about discovery and the stories we overlook."
    },
    {
      "title": "The Keeper of Lost Things",
      "description": "A shopkeeper collects objects people leave behind and tries to reunite them with their owners.",
      "hint": "Contemporary fiction · Community · Change",
      "reveal": "A character-led story about community and belonging."
    },
    {
      "title": "When the River Changed",
      "description": "A town debates what to preserve when a development project threatens its future.",
      "hint": "Family drama · Memory · Secrets",
      "reveal": "A layered story about the past shaping the present."
    },
    {
      "title": "The Clockmaker's Secret",
      "description": "An apprentice notices that one old machine behaves unlike anything else in the workshop.",
      "hint": "Mystery · Suspense · Hidden connections",
      "reveal": "A mystery built around clues and hidden connections."
    },
    {
      "title": "A Season of Strangers",
      "description": "A student at a new school slowly learns what lies beneath its polished reputation.",
      "hint": "Adventure · History · Discovery",
      "reveal": "An adventure about discovery and the stories we overlook."
    },
    {
      "title": "The Paper Bridge",
      "description": "A journalist investigates a decades-old decision that changed two neighbouring communities.",
      "hint": "Contemporary fiction · Community · Change",
      "reveal": "A character-led story about community and belonging."
    },
    {
      "title": "Beyond the Orchard Wall",
      "description": "A curious child discovers a hidden path leading to a world governed by unfamiliar rules.",
      "hint": "Family drama · Memory · Secrets",
      "reveal": "A layered story about the past shaping the present."
    },
    {
      "title": "The Sunday Table",
      "description": "Three generations meet every week, until one announcement changes their family tradition.",
      "hint": "Mystery · Suspense · Hidden connections",
      "reveal": "A mystery built around clues and hidden connections."
    },
    {
      "title": "The Second Notebook",
      "description": "A writer finds a notebook containing a detailed account of events that have not happened yet.",
      "hint": "Adventure · History · Discovery",
      "reveal": "An adventure about discovery and the stories we overlook."
    },
    {
      "title": "The People of Platform Six",
      "description": "Regular commuters begin recognising one another, and a small kindness changes their routines.",
      "hint": "Contemporary fiction · Community · Change",
      "reveal": "A character-led story about community and belonging."
    }
],

  hot: [
    {
      statement: "A beautiful writing style cannot save a boring story.",
      responses: ["YOU AGREE! Beautiful prose needs a story worth telling.", "YOU DISAGREE! Sometimes language itself is the experience."]
    },
    {
      statement: "A book can be objectively well-written and still not be enjoyable.",
      responses: ["VALID! Literary quality and personal enjoyment aren't identical.", "CONTROVERSIAL! Perhaps enjoyment should count for more."]
    },
    {
      statement: "The side characters are sometimes more interesting than the protagonist.",
      responses: ["EXACTLY! Sometimes the supporting cast steals the entire show.", "NOT CONVINCED! The protagonist deserves their moment."]
    },
    {
      statement: "A sad ending does not automatically make a book profound.",
      responses: ["A VERY VALID TAKE. Sadness alone does not create depth.", "YOU DEFEND THE TRAGEDY! Emotional impact matters to you."]
    },
    {
      statement: "People should stop treating popular books as automatically inferior.",
      responses: ["PREACH! Popularity and literary merit can coexist.", "THE DEBATE CONTINUES! Popularity can influence how books are received."]
    },
    {
      statement: "Finishing a book you dislike is not an achievement.",
      responses: ["AGREED! Reading should not become an obligation.", "DISAGREED! Sometimes the best books require patience."]
    },
    {
      statement: "A book's popularity should never determine its literary value.",
      responses: ["EXACTLY! Popularity is not a literary measurement.", "NOT SO FAST! Popularity can sometimes reflect genuine quality."]
    },
    {
      statement: "First-person narration makes a story more emotionally engaging.",
      responses: ["YOU BELIEVE IN INTIMACY! Being inside a character's mind changes everything.", "NOT ALWAYS! Other perspectives can be equally powerful."]
    },
    {
      statement: "A book with an excellent beginning owes readers an equally strong ending.",
      responses: ["THE STANDARD HAS BEEN SET! A strong ending matters.", "ART IS COMPLICATED! Not every ending needs to satisfy everyone."]
    },
    {
      statement: "Reading classics should be an experience, not a compulsory achievement.",
      responses: ["WELL SAID! Reading should involve genuine curiosity.", "THE CLASSICS DEFENCE! Sometimes compulsory reading introduces unexpected favourites."]
    }
  ,
    {
      "statement": "A protagonist must be interesting, not necessarily likeable.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "An ending that explains everything can weaken a novel.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Books should not need a shocking twist to be memorable.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "An excellent supporting cast can rescue an ordinary plot.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Reading slowly can be more rewarding than finishing quickly.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A sequel should have a reason to exist beyond popularity.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Adaptations should capture a book's spirit, not copy every scene.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A narrator's voice matters as much as the events of the plot.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Some books are better discussed than reread.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A predictable story can still be beautifully told.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "World-building is wasted if readers do not care about the characters.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A short novel can leave a deeper impression than a long one.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "An ambiguous ending is not automatically a clever ending.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Authors should be allowed to write unlikeable protagonists.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "An emotional scene works best when the story has earned it.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Too many subplots can make a novel feel unfocused.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A book's setting can be as important as its protagonist.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Readers are allowed to abandon books without finishing them.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "Literary awards should not decide what ordinary readers enjoy.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    },
    {
      "statement": "A memorable first sentence creates expectations the rest must meet.",
      "responses": [
        "YOU AGREE! There's a strong case for that position.",
        "YOU DISAGREE! The opposite view deserves a hearing too."
      ]
    }
],

  guess: [
    {
      question: "Which novel follows Ifemelu as she navigates identity, race and life between Nigeria and America?",
      options: ["Purple Hibiscus", "Americanah", "Half of a Yellow Sun"],
      answer: 1,
      explanation: "Americanah by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which novel centres on the Nigerian Civil War through the lives of several characters?",
      options: ["Half of a Yellow Sun", "Dream Count", "The Thing Around Your Neck"],
      answer: 0,
      explanation: "Half of a Yellow Sun by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which novel follows Kambili and her family?",
      options: ["Americanah", "Purple Hibiscus", "The Great Gatsby"],
      answer: 1,
      explanation: "Purple Hibiscus by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which author wrote Things Fall Apart?",
      options: ["Wole Soyinka", "Chinua Achebe", "Chimamanda Ngozi Adichie"],
      answer: 1,
      explanation: "Things Fall Apart was written by Chinua Achebe."
    },
    {
      question: "Who wrote Jane Eyre?",
      options: ["Emily Brontë", "Jane Austen", "Charlotte Brontë"],
      answer: 2,
      explanation: "Jane Eyre was written by Charlotte Brontë."
    },
    {
      question: "Who wrote The Great Gatsby?",
      options: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck"],
      answer: 1,
      explanation: "The Great Gatsby was written by F. Scott Fitzgerald."
    },
    {
      question: "Which novel features the character Okonkwo?",
      options: ["Things Fall Apart", "Arrow of God", "No Longer at Ease"],
      answer: 0,
      explanation: "Okonkwo is the central character in Things Fall Apart by Chinua Achebe."
    },
    {
      question: "Who wrote Pride and Prejudice?",
      options: ["Charlotte Brontë", "Jane Austen", "George Eliot"],
      answer: 1,
      explanation: "Pride and Prejudice was written by Jane Austen."
    },
    {
      question: "Which Shakespeare play features Romeo and Juliet?",
      options: ["Macbeth", "Hamlet", "Romeo and Juliet"],
      answer: 2,
      explanation: "Romeo and Juliet is one of Shakespeare's tragedies."
    },
    {
      question: "Who wrote The Old Man and the Sea?",
      options: ["George Orwell", "Ernest Hemingway", "Charles Dickens"],
      answer: 1,
      explanation: "The Old Man and the Sea was written by Ernest Hemingway."
    }
  ,
    {
      "question": "Which novel follows Scout Finch in a small Alabama town?",
      "options": [
        "To Kill a Mockingbird",
        "The Color Purple",
        "Little Women"
      ],
      "answer": 0,
      "explanation": "To Kill a Mockingbird by Harper Lee."
    },
    {
      "question": "Who wrote The Secret Garden?",
      "options": [
        "Louisa May Alcott",
        "Frances Hodgson Burnett",
        "E. B. White"
      ],
      "answer": 1,
      "explanation": "The Secret Garden was written by Frances Hodgson Burnett."
    },
    {
      "question": "Which novel features the March sisters?",
      "options": [
        "Little Women",
        "Anne of Green Gables",
        "Jane Eyre"
      ],
      "answer": 0,
      "explanation": "Little Women by Louisa May Alcott."
    },
    {
      "question": "Who wrote The Lion, the Witch and the Wardrobe?",
      "options": [
        "J. R. R. Tolkien",
        "C. S. Lewis",
        "Philip Pullman"
      ],
      "answer": 1,
      "explanation": "The Lion, the Witch and the Wardrobe was written by C. S. Lewis."
    },
    {
      "question": "Which novel follows Auggie starting at a new school?",
      "options": [
        "Wonder",
        "Holes",
        "Bridge to Terabithia"
      ],
      "answer": 0,
      "explanation": "Wonder by R. J. Palacio."
    },
    {
      "question": "Who wrote The Diary of a Young Girl?",
      "options": [
        "Malala Yousafzai",
        "Anne Frank",
        "Miep Gies"
      ],
      "answer": 1,
      "explanation": "The Diary of a Young Girl is by Anne Frank."
    },
    {
      "question": "Which novel features Huckleberry Finn?",
      "options": [
        "The Adventures of Tom Sawyer",
        "The Adventures of Huckleberry Finn",
        "Treasure Island"
      ],
      "answer": 1,
      "explanation": "The Adventures of Huckleberry Finn by Mark Twain."
    },
    {
      "question": "Who wrote Matilda?",
      "options": [
        "Roald Dahl",
        "Michael Morpurgo",
        "David Walliams"
      ],
      "answer": 0,
      "explanation": "Matilda was written by Roald Dahl."
    },
    {
      "question": "Which novel follows Anne Shirley on Prince Edward Island?",
      "options": [
        "Heidi",
        "Anne of Green Gables",
        "Pollyanna"
      ],
      "answer": 1,
      "explanation": "Anne of Green Gables by L. M. Montgomery."
    },
    {
      "question": "Who wrote The Hunger Games?",
      "options": [
        "Veronica Roth",
        "Suzanne Collins",
        "Cassandra Clare"
      ],
      "answer": 1,
      "explanation": "The Hunger Games was written by Suzanne Collins."
    },
    {
      "question": "Which novel features Ponyboy Curtis?",
      "options": [
        "The Outsiders",
        "The Catcher in the Rye",
        "Lord of the Flies"
      ],
      "answer": 0,
      "explanation": "The Outsiders by S. E. Hinton."
    },
    {
      "question": "Who wrote The Boy in the Striped Pyjamas?",
      "options": [
        "John Boyne",
        "Markus Zusak",
        "Michael Morpurgo"
      ],
      "answer": 0,
      "explanation": "The Boy in the Striped Pyjamas was written by John Boyne."
    },
    {
      "question": "Which novel follows a young orphan named Pip?",
      "options": [
        "Oliver Twist",
        "Great Expectations",
        "David Copperfield"
      ],
      "answer": 1,
      "explanation": "Great Expectations by Charles Dickens."
    },
    {
      "question": "Who wrote The House on Mango Street?",
      "options": [
        "Sandra Cisneros",
        "Toni Morrison",
        "Maya Angelou"
      ],
      "answer": 0,
      "explanation": "The House on Mango Street was written by Sandra Cisneros."
    },
    {
      "question": "Which book features Willy Wonka's chocolate factory?",
      "options": [
        "James and the Giant Peach",
        "Charlie and the Chocolate Factory",
        "The BFG"
      ],
      "answer": 1,
      "explanation": "Charlie and the Chocolate Factory by Roald Dahl."
    },
    {
      "question": "Who wrote The Fault in Our Stars?",
      "options": [
        "John Green",
        "Nicholas Sparks",
        "Rick Riordan"
      ],
      "answer": 0,
      "explanation": "The Fault in Our Stars was written by John Green."
    },
    {
      "question": "Which novel follows Jonas in a tightly controlled community?",
      "options": [
        "The Giver",
        "Divergent",
        "The Maze Runner"
      ],
      "answer": 0,
      "explanation": "The Giver by Lois Lowry."
    },
    {
      "question": "Who wrote Things Fall Apart?",
      "options": [
        "Chinua Achebe",
        "Cyprian Ekwensi",
        "Chimamanda Ngozi Adichie"
      ],
      "answer": 0,
      "explanation": "Things Fall Apart was written by Chinua Achebe."
    },
    {
      "question": "Which novel features Hercule Poirot?",
      "options": [
        "The Hound of the Baskervilles",
        "Murder on the Orient Express",
        "The Moonstone"
      ],
      "answer": 1,
      "explanation": "Murder on the Orient Express by Agatha Christie."
    },
    {
      "question": "Who wrote The Hobbit?",
      "options": [
        "C. S. Lewis",
        "J. R. R. Tolkien",
        "Ursula K. Le Guin"
      ],
      "answer": 1,
      "explanation": "The Hobbit was written by J. R. R. Tolkien."
    }
],

  character: [
    {
      title: "The Unreliable Friend",
      story: "A character repeatedly hurts their closest friends but insists that everything was done for their protection.",
      question: "How do you classify this character?",
      options: ["MISUNDERSTOOD", "UNJUSTIFIED"],
      responses: ["THE DEFENCE HAS BEEN HEARD. Perhaps their intentions deserve consideration.", "CASE CLOSED? Good intentions do not automatically excuse harmful decisions."]
    },
    {
      title: "The Ambitious Sibling",
      story: "A character pursues personal success, even when their decisions create tension within their family.",
      question: "Are they wrong to put their ambitions first?",
      options: ["JUSTIFIED", "SELFISH"],
      responses: ["THE DEFENCE WINS. Personal ambition is not automatically selfish.", "THE PROSECUTION RESTS. Ambition should not come at everyone else's expense."]
    },
    {
      title: "The Silent Witness",
      story: "A character knows the truth about a serious misunderstanding but remains silent to protect someone they love.",
      question: "Can silence be justified?",
      options: ["YES", "NO"],
      responses: ["A DEFENSIBLE POSITION. Loyalty can make difficult decisions complicated.", "THE COURT DISAGREES. Silence can cause damage too."]
    },
    {
      title: "The Betrayed Leader",
      story: "A character becomes increasingly controlling after being betrayed by people they trusted.",
      question: "Does betrayal excuse their behaviour?",
      options: ["UNDERSTANDABLE", "UNACCEPTABLE"],
      responses: ["THE DEFENCE HAS A POINT. Context matters when judging a character.", "THE PROSECUTION WINS. Being hurt does not justify hurting everyone else."]
    },
    {
      title: "The Reluctant Hero",
      story: "A character refuses to help others because they believe the responsibility should never have been theirs.",
      question: "Are they selfish or simply setting boundaries?",
      options: ["SELFISH", "SETTING BOUNDARIES"],
      responses: ["THE COURT FINDS THEM GUILTY. Sometimes responsibility comes with difficult choices.", "ACQUITTED! Nobody is obligated to solve every problem."]
    },
    {
      title: "The Secret Keeper",
      story: "A character discovers a friend's secret but refuses to reveal it, even when doing so could prevent a misunderstanding.",
      question: "Is protecting the secret the right decision?",
      options: ["LOYAL", "IRRESPONSIBLE"],
      responses: ["The defence celebrates loyalty!", "The court believes honesty matters too."]
    },
    {
      title: "The Returning Rival",
      story: "A character reconnects with an old rival and discovers that the person has changed considerably.",
      question: "Should their past determine their future relationship?",
      options: ["YES", "NO"],
      responses: ["History cannot simply be ignored!", "People deserve the opportunity to change."]
    },
    {
      title: "The Sacrificing Parent",
      story: "A parent gives up personal ambitions to support their children's opportunities, but gradually becomes resentful.",
      question: "Does sacrifice create an obligation?",
      options: ["YES", "NO"],
      responses: ["Sacrifice deserves recognition!", "Love should not become a debt."]
    },
    {
      title: "The Convenient Apology",
      story: "A character apologises only after facing consequences for their actions, leaving others questioning their sincerity.",
      question: "Should the apology be accepted?",
      options: ["GIVE THEM A CHANCE", "TOO LATE"],
      responses: ["People can learn from their mistakes.", "An apology does not automatically restore trust."]
    },
    {
      title: "The Forgotten Promise",
      story: "A character breaks an important childhood promise because keeping it would prevent them from pursuing a new opportunity.",
      question: "Are they justified?",
      options: ["JUSTIFIED", "UNFAIR"],
      responses: ["Growth sometimes requires difficult decisions.", "Promises should mean something."]
    }
  ,
    {
      "title": "The Borrowed Courage",
      "story": "A character takes credit for a brave decision actually made by a friend who wanted to stay anonymous.",
      "question": "Is the character protecting someone or stealing recognition?",
      "options": [
        "PROTECTING",
        "TAKING CREDIT"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Unwanted Heir",
      "story": "A character inherits a responsibility they never asked for, while everyone assumes they should accept it.",
      "question": "Are they obligated to take the role?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Careful Liar",
      "story": "A character tells a small lie to spare a friend embarrassment, but it grows harder to maintain.",
      "question": "Was the first lie justified?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Changed Friend",
      "story": "A childhood friend returns with different values, making the old friendship difficult to recognise.",
      "question": "Should loyalty survive major change?",
      "options": [
        "YES",
        "NOT ALWAYS"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Quiet Achiever",
      "story": "A character avoids recognition, allowing others to take credit for their work.",
      "question": "Is staying quiet admirable or unfair to themselves?",
      "options": [
        "ADMIRABLE",
        "UNFAIR"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Protective Sibling",
      "story": "An older sibling makes decisions for a younger one, believing experience gives them the right.",
      "question": "Is protection becoming control?",
      "options": [
        "PROTECTION",
        "CONTROL"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Convenient Friend",
      "story": "A character appears whenever they need help but disappears when friends need support.",
      "question": "Can the friendship be repaired?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Reluctant Truth-Teller",
      "story": "A character reveals a truth that will hurt someone but may prevent a larger misunderstanding.",
      "question": "Was telling the truth right?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Ambitious Outsider",
      "story": "A newcomer succeeds quickly, creating resentment among people who have been there longer.",
      "question": "Are the others justified in resenting them?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Forgiving Rival",
      "story": "A character forgives a former rival, but friends believe the decision shows weakness.",
      "question": "Is forgiveness a sign of strength?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Absent Friend",
      "story": "A character misses an important moment because of a private problem they have not shared.",
      "question": "Should their friends forgive them?",
      "options": [
        "YES",
        "IT DEPENDS"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Reluctant Leader",
      "story": "A capable character refuses leadership, even though the group needs direction.",
      "question": "Are they avoiding responsibility?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Public Apology",
      "story": "A character apologises publicly, but the person they hurt wanted a private conversation.",
      "question": "Does the apology count?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Unfair Comparison",
      "story": "A character compares achievements with a sibling and begins treating them as a rival.",
      "question": "Who is responsible for the tension?",
      "options": [
        "THE CHARACTER",
        "THE FAMILY"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Secret Ambition",
      "story": "A character hides an important dream because family expects them to follow another path.",
      "question": "Should they reveal it?",
      "options": [
        "YES",
        "NOT YET"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Loyal Witness",
      "story": "A character supports a friend in public but privately believes the friend made a serious mistake.",
      "question": "Is that loyalty or dishonesty?",
      "options": [
        "LOYALTY",
        "DISHONESTY"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Second Chance",
      "story": "A character who once let everyone down gets another opportunity to prove themselves.",
      "question": "Should the group trust them again?",
      "options": [
        "YES",
        "NOT IMMEDIATELY"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Unseen Contributor",
      "story": "A character does much of the work behind a group success but receives little recognition.",
      "question": "Should they confront the group?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Divided Promise",
      "story": "A character makes promises to two people whose needs eventually conflict.",
      "question": "Which promise should matter more?",
      "options": [
        "THE FIRST PROMISE",
        "THE GREATER NEED"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    },
    {
      "title": "The Returning Mentor",
      "story": "A former mentor expects the character to follow old advice despite changed circumstances.",
      "question": "Should the character still listen?",
      "options": [
        "YES",
        "NO"
      ],
      "responses": [
        "There is a thoughtful case for that position.",
        "The other side has a strong argument too."
      ]
    }
]
};


const TBR_RECOMMENDATIONS = [
  {
    title: "The Inheritance Games",
    author: "Jennifer Lynn Barnes",
    description: "A teenager unexpectedly inherits a billionaire's fortune and must solve the puzzles and family secrets surrounding it.",
    tags: ["mystery", "fast", "character"],
    note: "A contemporary YA page-turner packed with puzzles, rivalries and family secrets."
  },
  {
    title: "A Good Girl's Guide to Murder",
    author: "Holly Jackson",
    description: "A student reopens a supposedly solved local murder for a school project and discovers that the official story may be wrong.",
    tags: ["mystery", "fast", "character", "contemporary"],
    note: "A modern, twist-heavy YA mystery with an investigative podcast feel; includes crime and some mature themes."
  },
  {
    title: "The Book Thief",
    author: "Markus Zusak",
    description: "In Nazi Germany, young Liesel discovers the power of words while living with her foster family during the Second World War.",
    tags: ["historical", "emotional", "character", "social", "reflective"],
    note: "A modern classic about books, family and humanity during wartime; deals with the Holocaust and war."
  },
  {
    title: "Half of a Yellow Sun",
    author: "Chimamanda Ngozi Adichie",
    description: "Set during the Nigerian-Biafran War, the novel follows Ugwu, Olanna, Kainene and the people around them as their lives are reshaped by love, loyalty and conflict.",
    tags: ["historical", "emotional", "character", "social", "reflective"],
    note: "Rich, character-driven Nigerian historical fiction with layered relationships; includes war, violence and mature themes."
  },
  {
    title: "The Door of No Return",
    author: "Kwame Alexander",
    description: "In 1860s Ghana, a young boy's life changes dramatically when he is taken from his village and separated from everything he knows.",
    tags: ["historical", "emotional", "character", "social", "adventure"],
    note: "A powerful, accessible verse novel rooted in Ghanaian history; explores enslavement and loss."
  },
  {
    title: "Purple Hibiscus",
    author: "Chimamanda Ngozi Adichie",
    description: "Kambili, a quiet teenager in Nigeria, begins to see her family and country differently after visiting her outspoken aunt.",
    tags: ["contemporary", "character", "emotional", "social", "reflective"],
    note: "Character-driven Nigerian fiction about family, voice and political change; includes domestic abuse."
  },
  {
    title: "The Thing About Jellyfish",
    author: "Ali Benjamin",
    description: "After the death of her former best friend, a young girl tries to understand what happened and finds comfort in learning about jellyfish.",
    tags: ["contemporary", "character", "emotional", "reflective"],
    note: "A thoughtful coming-of-age story about grief, friendship and curiosity."
  },
  {
    title: "Front Desk",
    author: "Kelly Yang",
    description: "Mia Tang helps her immigrant parents manage a motel in California while navigating school, friendship and unfair treatment.",
    tags: ["contemporary", "character", "social", "emotional"],
    note: "Warm, accessible contemporary fiction about family, belonging and standing up for others."
  },
  {
    title: "The Hate U Give",
    author: "Angie Thomas",
    description: "Sixteen-year-old Starr moves between two worlds and finds her voice after witnessing a life-changing event involving her childhood friend.",
    tags: ["contemporary", "character", "social", "emotional", "reflective"],
    note: "A gripping contemporary YA novel about identity, community and speaking up; includes racism, police violence and strong language."
  },
  {
    title: "The Sun Is Also a Star",
    author: "Nicola Yoon",
    description: "Over the course of one day in New York, two teenagers meet and challenge each other's ideas about love, family and the future.",
    tags: ["contemporary", "character", "emotional", "fast"],
    note: "A lively, present-day story about chance, identity and family expectations."
  },
  {
    title: "The Girl Who Drank the Moon",
    author: "Kelly Barnhill",
    description: "A young girl raised by a witch discovers that magic is part of her story and that her world holds long-buried secrets.",
    tags: ["fantasy", "adventure", "emotional", "character"],
    note: "A more recent fantasy with an emotional core and a richly built world."
  },
  {
    title: "The Giver",
    author: "Lois Lowry",
    description: "In a seemingly orderly community, twelve-year-old Jonas is chosen to receive memories that reveal what his society has hidden.",
    tags: ["social", "reflective", "fast", "fantasy", "character"],
    note: "A compact modern classic that raises questions about memory, choice and conformity."
  },
  {
    title: "The Remarkable Journey of Coyote Sunrise",
    author: "Dan Gemeinhart",
    description: "Coyote and her father travel across the country in a school bus, until a discovery gives her a reason to change their route.",
    tags: ["adventure", "emotional", "character", "contemporary"],
    note: "A heartfelt contemporary road-trip story about family, grief and connection."
  },
  {
    title: "The Last Cuentista",
    author: "Donna Barba Higuera",
    description: "After Earth is lost, Petra wakes on a new planet with the memories of old stories that may be the key to her people's future.",
    tags: ["fantasy", "adventure", "social", "fast", "emotional"],
    note: "A 2021 science-fiction adventure about memory, storytelling and protecting culture."
  },
  {
    title: "When You Reach Me",
    author: "Rebecca Stead",
    description: "Miranda's ordinary New York life begins to shift when she receives mysterious notes that seem to know things before they happen.",
    tags: ["mystery", "contemporary", "reflective", "character"],
    note: "A clever, compact contemporary mystery about friendship, time and the details that connect a life."
  },
  {
    title: "The Parker Inheritance",
    author: "Varian Johnson",
    description: "A girl discovers a puzzling letter in her grandmother's house and follows clues into a buried piece of her town's history.",
    tags: ["mystery", "historical", "social", "character", "reflective"],
    note: "A layered 2018 mystery connecting family, friendship and the history of racial injustice."
  },
  {
    title: "The First Rule of Punk",
    author: "Celia C. Pérez",
    description: "Malú starts a band and finds her own voice while adjusting to a new school and expectations about who she should be.",
    tags: ["contemporary", "character", "social", "emotional"],
    note: "A lively contemporary coming-of-age story about identity, creativity, friendship and belonging."
  },
  {
    title: "The Wild Robot",
    author: "Peter Brown",
    description: "A robot named Roz finds herself alone in the wilderness and gradually learns how to live among the island's animals.",
    tags: ["adventure", "emotional", "character", "fantasy"],
    note: "A warm, accessible adventure about nature, adaptation, kindness and unexpected family."
  },
  {
    title: "The Blackbird Girls",
    author: "Anne Blankman",
    description: "Two girls from very different backgrounds are brought together by the Chernobyl disaster and must find a way forward.",
    tags: ["historical", "emotional", "character", "social", "adventure"],
    note: "A moving, relatively recent historical novel about friendship, prejudice and survival."
  },
  {
    title: "The Mysterious Benedict Society",
    author: "Trenton Lee Stewart",
    description: "Four gifted children answer an unusual advertisement and are sent undercover to investigate a strange school.",
    tags: ["mystery", "fast", "adventure", "character"],
    note: "A playful modern-era puzzle adventure with teamwork, eccentric characters and plenty to solve."
  },
  {
    title: "The Poet X",
    author: "Elizabeth Acevedo",
    description: "A teenager in Harlem discovers a way to express her thoughts and push back against the expectations placed on her.",
    tags: ["contemporary", "character", "emotional", "social", "reflective"],
    note: "A powerful contemporary novel in verse about identity, family and finding a voice; includes mature family and relationship themes."
  },
  {
    title: "The Remarkable Life of Sam Hell",
    author: "Robert Dugoni",
    description: "A man looks back on the friendships, setbacks and choices that shaped his unusual life.",
    tags: ["character", "emotional", "reflective", "contemporary"],
    note: "A character-led modern novel about belonging and resilience; written for an adult readership."
  },
  {
    title: "Americanah",
    author: "Chimamanda Ngozi Adichie",
    description: "Ifemelu and Obinze are separated by migration and circumstance, building very different lives before the possibility of reunion brings their stories back together.",
    tags: ["contemporary", "character", "social", "emotional", "reflective"],
    note: "A witty, perceptive novel about identity, race, migration and belonging; includes adult relationships and mature themes."
  },
  {
    title: "Homegoing",
    author: "Yaa Gyasi",
    description: "Two half-sisters begin separate family lines in eighteenth-century Ghana, and their descendants' stories trace the lasting effects of history across generations.",
    tags: ["historical", "emotional", "character", "social", "reflective"],
    note: "An ambitious, multi-generational novel about family, memory and the legacy of slavery; contains difficult historical and mature themes."
  },
  {
    title: "Percy Jackson",
    author: "Rick Riordan",
    description: "Percy Jackson discovers that the world of Greek mythology is real and finds himself at the centre of a series of quests involving gods, monsters, friendship and identity.",
    tags: ["fantasy", "adventure", "fast", "character"],
    note: "A witty, fast-moving fantasy series that brings classical mythology into the modern world. The first book is The Lightning Thief."
  },
  {
    title: "It Ends with Us",
    author: "Colleen Hoover",
    description: "Lily begins a new relationship while confronting difficult memories and the complicated realities of love, family and personal boundaries.",
    tags: ["contemporary", "character", "emotional", "reflective"],
    note: "A widely read contemporary novel dealing with domestic abuse and relationship dynamics; includes sexual content and other mature themes."
  },

];

const TBR_TAG_LABELS = {
  character: "memorable, layered characters",
  emotional: "emotional depth",
  mystery: "mystery and clever reveals",
  fast: "page-turning plots",
  historical: "stories rooted in history",
  social: "ideas about society and belonging",
  fantasy: "imagined worlds",
  adventure: "adventure and discovery",
  contemporary: "modern, recognisable lives",
  reflective: "thought-provoking storytelling"
};

function getTBRMatches() {
  const preferences = gameStates.tbr.preferences;
  const totalPreferenceWeight = Object.values(preferences)
    .reduce((sum, weight) => sum + weight, 0);

  const ranked = TBR_RECOMMENDATIONS.map(book => {
    const matchedTags = book.tags
      .filter(tag => preferences[tag] > 0)
      .sort((a, b) => preferences[b] - preferences[a]);
    const matchedWeight = matchedTags
      .reduce((sum, tag) => sum + preferences[tag], 0);

    // Balance profile coverage with how focused the book's own tags are.
    const profileCoverage = totalPreferenceWeight
      ? matchedWeight / totalPreferenceWeight : 0;
    const bookSpecificity = book.tags.length
      ? matchedTags.length / book.tags.length : 0;
    const fit = profileCoverage + bookSpecificity
      ? (2 * profileCoverage * bookSpecificity) /
        (profileCoverage + bookSpecificity) : 0;

    return { ...book, score: Math.round(fit * 100), matchedTags, matchedWeight };
  }).filter(book => book.matchedWeight > 0);

  return ranked
    .sort((a, b) => b.score - a.score || b.matchedWeight - a.matchedWeight)
    .slice(0, 3);
}

function renderTBRFinal(panel) {
  const state = gameStates.tbr;
  const preferences = state.preferences;
  const rankedTags = Object.entries(preferences)
    .sort((a, b) => b[1] - a[1]);
  const leadingTags = rankedTags.slice(0, 3).map(([tag]) => tag);
  const labels = leadingTags.map(tag => TBR_TAG_LABELS[tag]);
  const topTag = leadingTags[0];
  const secondTag = leadingTags[1];

  const profileNames = {
    character: "THE CHARACTER COLLECTOR",
    emotional: "THE FEELING SEEKER",
    mystery: "THE CLUE CHASER",
    fast: "THE PAGE-TURNER",
    historical: "THE TIME TRAVELLER",
    social: "THE BIG-PICTURE READER",
    fantasy: "THE WORLD EXPLORER",
    adventure: "THE ADVENTURE SEEKER",
    contemporary: "THE EVERYDAY OBSERVER",
    reflective: "THE THOUGHTFUL READER"
  };

  const profileDetails = {
    character: "You want people who feel complicated, convincing and impossible to forget.",
    emotional: "You want a story that makes you care. Strong feelings and meaningful relationships matter.",
    mystery: "You enjoy questions, hidden connections and the satisfaction of a reveal that clicks.",
    fast: "You like momentum: chapters that pull you forward and make stopping difficult.",
    historical: "You are drawn to stories that open a window onto another period and the people who lived through it.",
    social: "You like fiction with something to say about people, communities and the world around them.",
    fantasy: "You enjoy stepping outside the familiar and discovering worlds with their own rules.",
    adventure: "You want movement, discovery and characters who are changed by the journey.",
    contemporary: "You connect with recognisable lives, modern dilemmas and everyday details that matter.",
    reflective: "You enjoy stories that leave questions behind and give you something to turn over afterwards."
  };

  panel.appendChild(makeElement("span", "case-label", "YOUR READING PROFILE"));
  panel.appendChild(makeElement(
    "h3",
    "",
    topTag ? (profileNames[topTag] || "YOUR KIND OF READER") : "A shelf with your name on it."
  ));

  const summary = topTag
    ? profileDetails[topTag]
    : "Your reading taste is still taking shape. Try another round and see what rises to the surface.";
  const profileCard = makeElement("div", "tbr-profile-card");
  profileCard.appendChild(makeElement("span", "tbr-profile-kicker", "THE EDITORIAL PROFILE"));
  profileCard.appendChild(makeElement("p", "tbr-profile-summary", summary));

  if (labels.length) {
    profileCard.appendChild(makeElement(
      "p",
      "tbr-profile-tags",
      secondTag ? labels.slice(1).join("  /  ") : labels[0]
    ));
  }
  panel.appendChild(profileCard);

  const matches = getTBRMatches();
  panel.appendChild(makeElement(
    "p",
    "tbr-results-intro",
    matches.length ? "THREE BOOKS TO PUT ON YOUR RADAR" : "YOUR NEXT READING DISCOVERY"
  ));

  const list = makeElement("div", "tbr-recommendation-list");
  matches.forEach((book, index) => {
    const card = makeElement("article", "tbr-recommendation-card");
    const number = makeElement("span", "tbr-rec-number", `MATCH 0${index + 1} · ${book.score}% FIT`);
    const heading = makeElement("h4", "", book.title);
    const author = makeElement("p", "tbr-rec-author", `BY ${book.author.toUpperCase()}`);
    const description = makeElement("p", "tbr-rec-description", book.description);
    const reason = makeElement(
      "p",
      "tbr-rec-reason",
      `WHY IT MAY SUIT YOU: ${book.matchedTags.slice(0, 3).map(tag => TBR_TAG_LABELS[tag]).join(" + ")}.`
    );
    const note = makeElement("p", "tbr-rec-note", book.note);
    card.append(number, heading, author, description, reason, note);
    list.appendChild(card);
  });

  if (!matches.length) {
    list.appendChild(makeElement("p", "tbr-rec-description", "Try the test again to build a more detailed reading profile."));
  }
  panel.appendChild(list);

  panel.appendChild(makeElement(
    "p",
    "tbr-editor-note",
    "Your matches are ranked from the preferences you selected in this session. They are suggestions, not guarantees; check each book's themes and age guidance before choosing."
  ));
}

/* ==========================================
   SHARED GAME ENGINE
========================================== */

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

const GAME_CONFIG = {
  verdict: { section: "verdict", title: "THE VERDICT", type: "opinion" },
  tbr: { section: "tbr", title: "THE TBR TEST", type: "tbr" },
  blind: { section: "blind-date", title: "COVER STORY: UNKNOWN", type: "blind" },
  hot: { section: "hot-take", title: "THE HOT TAKE DESK", type: "hot" },
  guess: { section: "guess", title: "WHO SAID THAT?", type: "quiz" },
  character: { section: "character", title: "THE CHARACTER FILES", type: "opinion" }
};

const gameStates = {};

function getPanel(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return null;

  return section.querySelector(".paper-panel, .mystery-card");
}


/* ==========================================
   FRESH QUESTION SELECTION
========================================== */

function startGame(gameId) {
  const config = GAME_CONFIG[gameId];
  if (!config) return;

  const panel = getPanel(config.section);
  if (!panel) return;

  const previousQuestions = gameStates[gameId]
    ? gameStates[gameId].rounds.map(round => round._id)
    : [];

  const pool = GAME_DATA[gameId].map((round, index) => ({
    ...round,
    _id: `${gameId}-${index}`
  }));

  let available = pool.filter(
    round => !previousQuestions.includes(round._id)
  );

  if (available.length < 5) {
    available = pool;
  }

  gameStates[gameId] = {
    rounds: shuffle(available).slice(0, gameId === "tbr" ? 10 : 5),
    current: 0,
    score: 0,
    answers: [],
    preferences: {}
  };

  renderRound(gameId);
}


/* ==========================================
   ROUND DISPLAY
========================================== */

function renderRound(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];
  const panel = getPanel(config.section);

  if (!panel) return;

  if (state.current >= state.rounds.length) {
    if (gameId === "tbr") {
      panel.replaceChildren();
      renderTBRFinal(panel);
      addTBRFinishControls(panel);
    } else {
      showFinalResult(gameId);
    }

    // Bring the completed result into view instead of leaving it below the fold.
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const round = state.rounds[state.current];

  panel.replaceChildren();
  panel.classList.remove("is-result");

  const progress = makeElement(
    "div",
    "game-progress",
    `ROUND ${state.current + 1} OF ${state.rounds.length}`
  );

  const progressBar = makeElement("div", "game-progress-track");
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", `${config.title} progress`);
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", String(state.rounds.length));
  progressBar.setAttribute("aria-valuenow", String(state.current + 1));

  const progressFill = makeElement("div", "game-progress-fill");

  progressFill.style.width =
    `${((state.current + 1) / state.rounds.length) * 100}%`;

  progressBar.appendChild(progressFill);
  panel.append(progress, progressBar);

  if (config.type === "tbr") renderTBR(panel, round);
  else if (config.type === "blind") renderBlind(panel, round);
  else if (config.type === "hot") renderHot(panel, round);
  else if (config.type === "quiz") renderQuiz(panel, round);
  else renderOpinion(panel, round, gameId);
}

function addQuestion(panel, label, title) {
  panel.appendChild(makeElement("span", "case-label", label));
  panel.appendChild(makeElement("h3", "", title));
}

function addChoices(panel, options, callback, quiz = false) {
  const container = makeElement(
    "div",
    quiz ? "quiz-options" : "choice-row"
  );

  options.forEach((option, index) => {
    const button = makeElement(
      "button",
      quiz ? "quiz-option" : "choice-btn",
      option
    );

    button.type = "button";

    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      callback(index);
    });

    container.appendChild(button);
  });

  panel.appendChild(container);
}

function addResponse(panel, message, gameId) {
  panel.appendChild(makeElement("div", "game-result visible", message));

  const state = gameStates[gameId];
  const isFinalRound = state && state.current === state.rounds.length - 1;
  const next = makeElement(
    "button",
    "replay-button",
    isFinalRound ? "SEE MY RESULTS →" : "NEXT ROUND →"
  );
  next.type = "button";
  next.style.marginTop = "18px";

  next.addEventListener("click", () => {
    if (!state) return;

    state.current++;
    renderRound(gameId);
  });

  panel.appendChild(next);
}


/* ==========================================
   THE VERDICT + CHARACTER FILES
========================================== */

function renderOpinion(panel, round, gameId) {
  addQuestion(
    panel,
    gameId === "verdict" ? "CASE FILE" : "PERSON OF INTEREST",
    round.title
  );

  panel.appendChild(makeElement("p", "", round.story));
  panel.appendChild(makeElement("p", "question", round.detail || round.question));

  addChoices(panel, round.options, index => {
    const response = round.responses[index];

    gameStates[gameId].answers.push({
      prompt: round.title,
      choice: round.options[index]
    });

    addResponse(panel, response, gameId);
  });
}


/* ==========================================
   THE TBR TEST
========================================== */

function renderTBR(panel, round) {
  addQuestion(panel, `QUESTION ${gameStates.tbr.current + 1} OF ${gameStates.tbr.rounds.length}`, round.prompt);

  const container = makeElement("div", "quiz-options tbr-answer-options");

  round.options.forEach(option => {
    const button = makeElement("button", "quiz-option", option.label);
    button.type = "button";

    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      option.tags.forEach((tag, index) => {
        // The first tag is the option's main reading signal; the rest add nuance.
        const weight = index === 0 ? 2 : 1;
        gameStates.tbr.preferences[tag] =
          (gameStates.tbr.preferences[tag] || 0) + weight;
      });

      gameStates.tbr.answers.push({
        prompt: round.prompt,
        choice: option.label
      });

      const feedback = makeElement(
        "div",
        "game-result visible",
        "Filed. Your reading profile is taking shape…"
      );
      panel.appendChild(feedback);

      const next = makeElement(
        "button",
        "replay-button",
        gameStates.tbr.current === gameStates.tbr.rounds.length - 1 ? "SEE MY BOOK MATCHES →" : "NEXT QUESTION →"
      );
      next.type = "button";
      next.addEventListener("click", () => {
        gameStates.tbr.current++;
        renderRound("tbr");
      });
      panel.appendChild(next);
    });

    container.appendChild(button);
  });

  panel.appendChild(container);
}


/* ==========================================
   COVER STORY: UNKNOWN
========================================== */

function renderBlind(panel, round) {
  addQuestion(panel, "YOUR MYSTERY BOOK", round.title);

  panel.appendChild(makeElement("p", "", round.description));
  panel.appendChild(makeElement("p", "mystery-hint", round.hint));

  addChoices(panel, ["I'D TAKE THE CHANCE", "NOT MY KIND OF BOOK"], index => {
    const message = index === 0
      ? `BRAVE CHOICE! ${round.reveal}`
      : "Fair enough. Sometimes a reader needs a little more information.";

    gameStates.blind.answers.push({
      prompt: round.title,
      choice: index === 0 ? "I'D TAKE THE CHANCE" : "NOT MY KIND OF BOOK"
    });

    addResponse(panel, message, "blind");
  });
}


/* ==========================================
   THE HOT TAKE DESK
========================================== */

function renderHot(panel, round) {
  addQuestion(panel, "TODAY'S OPINION", round.statement);

  panel.appendChild(
    makeElement("p", "", "Literary wisdom or outrageous oversimplification?")
  );

  addChoices(panel, ["VALID TAKE", "BAD TAKE"], index => {
    gameStates.hot.answers.push({
      prompt: round.statement,
      choice: index === 0 ? "VALID TAKE" : "BAD TAKE"
    });

    addResponse(panel, round.responses[index], "hot");
  });
}


/* ==========================================
   WHO SAID THAT?
========================================== */

function renderQuiz(panel, round) {
  addQuestion(panel, "LITERARY QUESTION", round.question);

  const options = shuffle(
    round.options.map((text, originalIndex) => ({
      text,
      correct: originalIndex === round.answer
    }))
  );

  const container = makeElement("div", "quiz-options");

  options.forEach(option => {
    const button = makeElement("button", "quiz-option", option.text);
    button.type = "button";

    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      gameStates.guess.answers.push({
        prompt: round.question,
        choice: option.text,
        correct: option.correct
      });

      if (option.correct) {
        gameStates.guess.score++;

        addResponse(
          panel,
          `CORRECT! 🎉 ${round.explanation}`,
          "guess"
        );
      } else {
        addResponse(
          panel,
          `NOT QUITE! ${round.explanation}`,
          "guess"
        );
      }
    });

    container.appendChild(button);
  });

  panel.appendChild(container);
}


function addTBRFinishControls(panel) {
  const replay = makeElement("button", "replay-button", "TAKE THE TEST AGAIN ↻");
  replay.type = "button";
  replay.addEventListener("click", () => startGame("tbr"));

  const share = makeElement("button", "replay-button game-share-button", "SHARE MY RESULTS ↗");
  share.type = "button";
  const status = makeElement("span", "share-status");
  status.setAttribute("aria-live", "polite");
  share.addEventListener("click", () => shareGameResult("tbr", share, status));
  panel.append(replay, share, status);
}


/* ==========================================
   SHAREABLE RESULTS
========================================== */

function buildShareText(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];

  const sectionUrl =
    `${window.location.origin}${window.location.pathname}#${config.section}`;

  const lines = [
    `I just played ${config.title} at The Detour on My Literary Corner!`
  ];

  if (config.type === "quiz") {
    lines.push(`My score: ${state.score}/${state.rounds.length}.`);
  } else {
    lines.push(`I completed ${state.rounds.length} rounds.`);
  }

  if (state.answers.length) {
    lines.push("My answers:");

    state.answers.forEach((answer, index) => {
      const marker = answer.correct === undefined
        ? ""
        : (answer.correct ? " ✓" : " ✗");

      lines.push(
        `${index + 1}. ${answer.prompt} — ${answer.choice}${marker}`
      );
    });
  }

  lines.push(`Play here: ${sectionUrl}`);

  return lines.join("\n");
}

async function shareGameResult(gameId, button, status) {
  const text = buildShareText(gameId);

  const shareData = {
    title: "The Detour | My Literary Corner",
    text,
    url: window.location.href.split("#")[0] +
      `#${GAME_CONFIG[gameId].section}`
  };

  button.disabled = true;
  status.textContent = "Preparing your result…";

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      status.textContent = "Your result is ready to share.";
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      status.textContent = "Result copied. Paste it wherever you want to share it.";
      return;
    }

    const temporary = makeElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";

    document.body.appendChild(temporary);
    temporary.select();

    const copied = document.execCommand("copy");
    temporary.remove();

    status.textContent = copied
      ? "Result copied. Paste it wherever you want to share it."
      : "Sharing is unavailable in this browser. You can still screenshot your result.";

  } catch (error) {
    if (error && error.name === "AbortError") {
      status.textContent = "Share cancelled.";
    } else {
      status.textContent = "Could not share automatically. Try screenshotting your result.";
    }
  } finally {
    button.disabled = false;
  }
}


/* ==========================================
   FINAL RESULTS + REPLAY
========================================== */

function showFinalResult(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];
  const panel = getPanel(config.section);

  panel.replaceChildren();
  panel.classList.add("is-result");
  panel.appendChild(makeElement("span", "case-label", "SESSION COMPLETE"));

  const answers = state.answers;
  const firstChoiceCount = answers.filter(answer =>
    answer.choice === (answer.choice && answer.choice.toUpperCase())
  ).length;

  panel.appendChild(makeElement(
    "h3",
    "result-headline",
    gameId === "verdict" ? "THE JURY HAS REACHED A VERDICT."
      : gameId === "blind" ? "YOUR READING INSTINCTS, REVEALED."
      : gameId === "hot" ? "THE DESK HAS YOUR OPINION."
      : gameId === "character" ? "THE CHARACTER FILES ARE CLOSED."
      : "THAT'S A WRAP!"
  ));

  if (config.type === "quiz") {
    const total = state.rounds.length;
    const percentage = total ? Math.round((state.score / total) * 100) : 0;
    panel.appendChild(makeElement(
      "p",
      "final-score result-score-card",
      `YOUR SCORE: ${state.score} / ${total} · ${percentage}%`
    ));

    let comment;
    if (percentage === 100) {
      comment = "A literary mastermind. Not a single question slipped past you.";
    } else if (percentage >= 80) {
      comment = "Excellent work. Your literary knowledge is in fine form.";
    } else if (percentage >= 60) {
      comment = "A strong showing. You know your way around a bookshelf.";
    } else if (percentage >= 40) {
      comment = "Some familiar titles, some surprises. Your next reading rabbit-hole awaits.";
    } else {
      comment = "A few tricky ones in there. Consider this your excuse to explore the shelves.";
    }
    panel.appendChild(makeElement("p", "", comment));
  } else {
    panel.appendChild(makeElement(
      "p",
      "",
      `You completed all ${state.rounds.length} rounds. Here's what your choices say about this session.`
    ));

    const summary = makeElement("div", "game-result visible game-session-summary");

    if (gameId === "blind") {
      const yes = answers.filter(a => a.choice === "I'D TAKE THE CHANCE").length;
      const no = answers.length - yes;
      const title = yes > no ? "THE ADVENTUROUS READER"
        : no > yes ? "THE SELECTIVE READER"
        : "THE CAUTIOUS-BUT-CURIOUS READER";
      const detail = yes > no
        ? "You were more willing to take a chance on an unfamiliar story. Curiosity is clearly part of your reading style."
        : no > yes
        ? "You prefer a stronger sense of what you're getting into before committing. Your TBR deserves a little quality control."
        : "You balanced curiosity with caution. Some mysteries earned a chance; others needed a better pitch.";
      summary.append(
        makeElement("strong", "", title),
        makeElement("p", "", `You took a chance on ${yes} of ${answers.length} mystery pitches and passed on ${no}.`),
        makeElement("p", "", detail)
      );
    } else if (gameId === "hot") {
      const agree = answers.filter(a => a.choice === "VALID TAKE").length;
      const disagree = answers.length - agree;
      const title = agree > disagree ? "THE LITERARY DEFENDER"
        : disagree > agree ? "THE PROFESSIONAL CONTRARIAN"
        : "THE INDEPENDENT THINKER";
      const detail = agree > disagree
        ? "You found more wisdom than nonsense in today's literary hot takes."
        : disagree > agree
        ? "You weren't easily convinced. You prefer to challenge a claim before accepting it."
        : "You gave the takes a fair hearing and refused to agree just for the sake of it.";
      summary.append(
        makeElement("strong", "", title),
        makeElement("p", "", `You accepted ${agree} takes and rejected ${disagree}.`),
        makeElement("p", "", detail)
      );
    } else {
      const first = answers.filter(a => {
        const round = state.rounds.find(r => r.title === a.prompt);
        return round && a.choice === round.options[0];
      }).length;
      const second = answers.length - first;
      const isVerdict = gameId === "verdict";
      const title = first > second
        ? (isVerdict ? "THE PROSECUTION-LEANING JUROR" : "THE INSTINCTIVE CHARACTER JUDGE")
        : second > first
        ? (isVerdict ? "THE DEFENCE-LEANING JUROR" : "THE CONTEXT-FIRST CHARACTER JUDGE")
        : "THE BALANCED JUROR";
      const detail = first > second
        ? "You tended to favour the first argument presented. Your decisions leaned towards firm judgement."
        : second > first
        ? "You tended to favour the alternative argument. You were more inclined to leave room for context."
        : "You split your decisions evenly, suggesting you weighed each case on its own merits.";
      summary.append(
        makeElement("strong", "", title),
        makeElement("p", "", `Your choices split ${first} to ${second} across the two positions.`),
        makeElement("p", "", detail)
      );
    }

    panel.appendChild(summary);
  }

  const replay = makeElement("button", "replay-button", "PLAY AGAIN ↻");
  replay.type = "button";
  replay.addEventListener("click", () => startGame(gameId));

  const share = makeElement("button", "replay-button game-share-button", "SHARE MY RESULT ↗");
  share.type = "button";

  const status = makeElement("span", "share-status");
  status.setAttribute("aria-live", "polite");

  share.addEventListener("click", () => shareGameResult(gameId, share, status));
  panel.append(replay, share, status);
}

/* ==========================================
   INITIALISE ALL SIX GAMES
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  Object.keys(GAME_CONFIG).forEach(startGame);
});
