-- Seed Categories
INSERT INTO categories (name)
VALUES
    ('Categorization'),
    ('Hope'),
    ('Happiness'),
    ('Life Lessons')
ON CONFLICT (name) DO NOTHING;


-- Seed Quotes
INSERT INTO quotes (quote, author, category_id)
VALUES
(
    'We are much too much inclined in these days to divide people into permanent categories, forgetting that a category only exists for its special purpose and must be forgotten as soon as that purpose is served.',
    'Dorothy L. Sayers',
    (SELECT id FROM categories WHERE name = 'Categorization')
),
(
    'It''s really a wonder that I haven''t dropped all my ideals, because they seem so absurd and impossible to carry out. Yet I keep them, because in spite of everything, I still believe that people are really good at heart.',
    'Anne Frank',
    (SELECT id FROM categories WHERE name = 'Hope')
),
(
    'For every minute you are angry you lose sixty seconds of happiness.',
    'Ralph Waldo Emerson',
    (SELECT id FROM categories WHERE name = 'Happiness')
),
(
    'The uniqueness of every soul is not a theme that our current culture, obsessed with group identities, cares to assert.',
    'Dean Koontz',
    (SELECT id FROM categories WHERE name = 'Categorization')
),
(
    'Attitude is a choice. Happiness is a choice. Optimism is a choice. Kindness is a choice. Giving is a choice. Respect is a choice. Whatever choice you make makes you. Choose wisely.',
    'Roy T. Bennett',
    (SELECT id FROM categories WHERE name = 'Life Lessons')
),
(
    'Courage is the most important of all the virtues because without courage, you can''t practice any other virtue consistently.',
    'Maya Angelou',
    (SELECT id FROM categories WHERE name = 'Life Lessons')
),
(
    'The trouble is if you don''t spend your life yourself, other people spend it for you.',
    'Peter Shaffer',
    (SELECT id FROM categories WHERE name = 'Life Lessons')
),
(
    'Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.',
    'Bill Keane',
    (SELECT id FROM categories WHERE name = 'Hope')
),
(
    'I felt my lungs inflate with the onrush of scenery—air, mountains, trees, people. I thought, "This is what it is to be happy.',
    'Sylvia Plath',
    (SELECT id FROM categories WHERE name = 'Happiness')
),
(
    'The very least you can do in your life is figure out what you hope for. And the most you can do is live inside that hope. Not admire it from a distance but live right in it, under its roof.',
    'Barbara Kingsolver',
    (SELECT id FROM categories WHERE name = 'Hope')
);