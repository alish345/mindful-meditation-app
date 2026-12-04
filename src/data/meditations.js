// Local catalog of guided meditations shown on the Home and Detail screens.

export const CATEGORIES = ['All', 'Calm', 'Sleep', 'Focus', 'Energy'];

export const MEDITATIONS = [
  {
    id: 'm1',
    title: 'Morning Calm',
    category: 'Calm',
    duration: 10,
    level: 'Beginner',
    icon: 'sunny-outline',
    color: '#F2B84B',
    rating: 4.8,
    about:
      'A gentle start to the day. This session helps you wake up slowly, notice how your body feels and set a calm intention before the day gets busy.',
    instructions: [
      'Sit upright on a chair or cushion with your feet on the floor.',
      'Close your eyes and take three slow, deep breaths.',
      'Scan your body from head to toe and relax every tense spot.',
      'Choose one simple intention for the day and repeat it silently.',
      'Open your eyes slowly when the bell sounds.',
    ],
  },
  {
    id: 'm2',
    title: 'Deep Sleep Body Scan',
    category: 'Sleep',
    duration: 20,
    level: 'All levels',
    icon: 'moon-outline',
    color: '#5C4B99',
    rating: 4.9,
    about:
      'A slow body scan done lying in bed. It lowers your heart rate and quiets racing thoughts so you can fall asleep more easily.',
    instructions: [
      'Lie on your back with your arms beside your body.',
      'Breathe in for 4 seconds and out for 6 seconds.',
      'Move your attention through each part of the body, starting at the toes.',
      'If a thought appears, notice it and return to the body.',
      'Let yourself drift off; there is no need to finish the session.',
    ],
  },
  {
    id: 'm3',
    title: 'Focus Booster',
    category: 'Focus',
    duration: 8,
    level: 'Intermediate',
    icon: 'bulb-outline',
    color: '#3FA796',
    rating: 4.7,
    about:
      'A short concentration exercise before study or work. You train attention by counting breaths and bringing the mind back each time it wanders.',
    instructions: [
      'Sit with a straight back and rest your hands on your knees.',
      'Count each exhale from one to ten, then start again.',
      'If you lose count, simply start again from one.',
      'Finish with one minute of open awareness of sounds around you.',
    ],
  },
  {
    id: 'm4',
    title: 'Stress Relief Breathing',
    category: 'Calm',
    duration: 5,
    level: 'Beginner',
    icon: 'leaf-outline',
    color: '#6FBF73',
    rating: 4.6,
    about:
      'Box breathing used by athletes and pilots to stay calm under pressure. Useful before exams, interviews or any stressful moment.',
    instructions: [
      'Breathe in through the nose for 4 seconds.',
      'Hold the breath for 4 seconds.',
      'Breathe out through the mouth for 4 seconds.',
      'Hold again for 4 seconds and repeat the cycle 8 times.',
    ],
  },
  {
    id: 'm5',
    title: 'Energy Reset',
    category: 'Energy',
    duration: 7,
    level: 'All levels',
    icon: 'flash-outline',
    color: '#E86F51',
    rating: 4.5,
    about:
      'A mid-day session that combines quick breathing with light stretching to fight the afternoon slump without coffee.',
    instructions: [
      'Stand up and stretch your arms over your head.',
      'Take 20 quick breaths through the nose, then one long exhale.',
      'Roll your shoulders and neck slowly for one minute.',
      'Finish with three calm breaths and notice the energy in your body.',
    ],
  },
  {
    id: 'm6',
    title: 'Evening Gratitude',
    category: 'Sleep',
    duration: 12,
    level: 'Beginner',
    icon: 'heart-outline',
    color: '#D96BA0',
    rating: 4.8,
    about:
      'End the day by remembering three good moments. Gratitude practice is linked to better mood and better sleep quality.',
    instructions: [
      'Sit or lie down in a comfortable position.',
      'Recall three good things that happened today, however small.',
      'For each one, notice how it felt and say "thank you" silently.',
      'Finish with a few slow breaths before sleep.',
    ],
  },
  {
    id: 'm7',
    title: 'Mindful Walking',
    category: 'Focus',
    duration: 15,
    level: 'Intermediate',
    icon: 'walk-outline',
    color: '#4B8BD9',
    rating: 4.6,
    about:
      'A moving meditation for people who find sitting still hard. You pay attention to every step, the ground under your feet and the air around you.',
    instructions: [
      'Find a quiet path of about 10 to 20 steps.',
      'Walk slowly and feel the heel, the sole and the toes touch the ground.',
      'At the end of the path, stop, breathe and turn around.',
      'When the mind wanders, return attention to your feet.',
    ],
  },
  {
    id: 'm8',
    title: 'Self-Compassion Break',
    category: 'Calm',
    duration: 9,
    level: 'All levels',
    icon: 'happy-outline',
    color: '#9C7BE0',
    rating: 4.7,
    about:
      'A kind pause for difficult moments. You learn to talk to yourself the way you would talk to a good friend.',
    instructions: [
      'Place a hand on your chest and feel its warmth.',
      'Name what is difficult right now: "This is a hard moment."',
      'Remind yourself that everyone struggles sometimes.',
      'Say a kind phrase to yourself, such as "May I be patient with myself."',
    ],
  },
];

export function getMeditationById(id) {
  return MEDITATIONS.find((item) => item.id === id);
}
