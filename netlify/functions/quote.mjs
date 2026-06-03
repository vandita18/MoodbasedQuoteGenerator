const quotes = {
  inspirational: [
    { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { content: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { content: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { content: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
    { content: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  ],
  funny: [
    { content: "I am so clever that sometimes I don't understand a single word of what I am saying.", author: "Oscar Wilde" },
    { content: "The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it.", author: "Terry Pratchett" },
    { content: "Age is of no importance unless you're a cheese.", author: "Billie Burke" },
    { content: "I always wanted to be somebody, but now I realize I should have been more specific.", author: "Lily Tomlin" },
    { content: "Light travels faster than sound. This is why some people appear bright until you hear them speak.", author: "Alan Dundes" },
    { content: "A day without sunshine is like, you know, night.", author: "Steve Martin" },
    { content: "If you think you are too small to make a difference, try sleeping with a mosquito.", author: "Dalai Lama" },
    { content: "The road to success is dotted with many tempting parking spaces.", author: "Will Rogers" },
  ],
  life: [
    { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { content: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln" },
    { content: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
    { content: "Life is either a daring adventure or nothing at all.", author: "Helen Keller" },
    { content: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas A. Edison" },
    { content: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
    { content: "Life is not measured by the number of breaths we take, but by the moments that take our breath away.", author: "Maya Angelou" },
    { content: "The biggest adventure you can take is to live the life of your dreams.", author: "Oprah Winfrey" },
  ],
  love: [
    { content: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
    { content: "We loved with a love that was more than love.", author: "Edgar Allan Poe" },
    { content: "Where there is love there is life.", author: "Mahatma Gandhi" },
    { content: "To love and be loved is to feel the sun from both sides.", author: "David Viscott" },
    { content: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
    { content: "The greatest happiness of life is the conviction that we are loved.", author: "Victor Hugo" },
    { content: "Love is not about how many days, months, or years you have been together. It's all about how much you love each other every single day.", author: "Unknown" },
    { content: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" },
  ],
  technology: [
    { content: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke" },
    { content: "It has become appallingly obvious that our technology has exceeded our humanity.", author: "Albert Einstein" },
    { content: "The science of today is the technology of tomorrow.", author: "Edward Teller" },
    { content: "Technology is best when it brings people together.", author: "Matt Mullenweg" },
    { content: "The advance of technology is based on making it fit in so that you don't really even notice it.", author: "Bill Gates" },
    { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
    { content: "Technology is nothing. What's important is that you have a faith in people.", author: "Steve Jobs" },
    { content: "The Internet is becoming the town square for the global village of tomorrow.", author: "Bill Gates" },
  ],
  happy: [
    { content: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
    { content: "The most wasted of days is one without laughter.", author: "E.E. Cummings" },
    { content: "Happiness is when what you think, what you say, and what you do are in harmony.", author: "Mahatma Gandhi" },
    { content: "Count your age by friends, not years. Count your life by smiles, not tears.", author: "John Lennon" },
    { content: "For every minute you are angry you lose sixty seconds of happiness.", author: "Ralph Waldo Emerson" },
    { content: "Happiness is a warm puppy.", author: "Charles M. Schulz" },
    { content: "Joy is not in things; it is in us.", author: "Richard Wagner" },
    { content: "The secret of happiness is not in doing what one likes, but in liking what one does.", author: "James M. Barrie" },
  ],
  sad: [
    { content: "The word 'happiness' would lose its meaning if it were not balanced by sadness.", author: "Carl Jung" },
    { content: "Even a happy life cannot be without a measure of darkness.", author: "Carl Jung" },
    { content: "Sadness flies away on the wings of time.", author: "Jean de La Fontaine" },
    { content: "There is no despair so absolute as that which comes with the first moments of our first great sorrow.", author: "George Eliot" },
    { content: "Tears are words that need to be written.", author: "Paulo Coelho" },
    { content: "It's sad when someone you know becomes someone you knew.", author: "Henry Rollins" },
    { content: "Behind every sweet smile, there is a bitter sadness that no one can ever see and feel.", author: "Tupac Shakur" },
    { content: "Every human walks around with a certain kind of sadness. They may not wear it on their sleeves, but it's there if you look deep.", author: "Taraji P. Henson" },
  ],
};

export default async (req) => {
  const mood = new URL(req.url).searchParams.get("mood") || "inspirational";
  const pool = quotes[mood] ?? quotes.inspirational;
  const quote = pool[Math.floor(Math.random() * pool.length)];
  return Response.json(quote);
};

export const config = {
  path: "/api/quote",
};
