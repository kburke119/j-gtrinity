export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Rodriguez",
    role: "Family Member",
    content: "J&G Trinity Care has been an absolute blessing for our family. The caregiver assigned to my mother is not only professional but incredibly compassionate. Thanks to the Personal Preference Program, we were able to hire someone who truly understands her needs."
  },
  {
    id: 2,
    name: "James Thompson",
    role: "Caregiver (HHA)",
    content: "Working with J&G Trinity Care has been the most rewarding experience of my career. The company truly values its caregivers and provides excellent support. I love being able to make a real difference in people's lives every day."
  },
  {
    id: 3,
    name: "Sarah Chen",
    role: "Client",
    content: "I was hesitant about accepting help at first, but the team at J&G Trinity Care made the transition so smooth. My caregiver helps with daily tasks while respecting my independence. The PPP program made this affordable for me."
  },
  {
    id: 4,
    name: "Robert Martinez",
    role: "Family Member",
    content: "Finding J&G Trinity Care has been a game-changer for our family. My brother needed consistent care, and through their guidance with the PPP program, I was able to become his paid caregiver. It's brought us closer together while ensuring he gets the best care possible."
  }
];
