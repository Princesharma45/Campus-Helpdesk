const faqs = [
      { keywords: ["library", "hours", "timing"], answer: "The library is open 8:00 AM - 10:00 PM on weekdays, and 9:00 AM - 6:00 PM on weekends. Extended hours until midnight during exams." },
      { keywords: ["fees", "payment", "pay", "tuition"], answer: "Pay semester fees through the student portal under 'Fee Payment'. We accept cards, net banking, and UPI. You can also visit the accounts office in Block A." },
      { keywords: ["timetable", "schedule", "class"], answer: "Your timetable is available on the student portal under Academic → Timetable. Download our mobile app for real-time schedule updates." },
      { keywords: ["hostel", "room", "accommodation"], answer: "Hostel applications open 2 weeks before each semester via the student portal under 'Accommodation'. Contact hostel office at Block H for queries." },
      { keywords: ["event", "fest", "cultural"], answer: "Check the Events section on the portal or our Instagram @campuslife. This month: Tech Fest (15th-17th), Cultural Night (22nd), Career Fair (28th)." },
      { keywords: ["certificate", "bonafide", "document"], answer: "Request certificates through the portal under Documents → Request Certificate. Processing takes 2-3 working days. Visit admin office for urgent requests." },
      { keywords: ["cafeteria", "canteen", "food", "mess"], answer: "Cafeteria hours: 7:30 AM - 9:00 PM. Breakfast 7:30-10 AM, Lunch 12-3 PM, Snacks 3-6 PM, Dinner 6:30-9 PM. Weekly menu posted on Mondays." },
      { keywords: ["professor", "faculty", "teacher", "contact"], answer: "Professor contacts are on the department website under 'Faculty'. Check office hours outside faculty rooms. Email via your official student ID." },
      { keywords: ["medical", "health", "doctor", "clinic"], answer: "Medical center is in Block M near main gate, open 24/7 for emergencies. Regular OPD: 9 AM - 5 PM. Emergency: 1800-XXX-XXXX." },
      { keywords: ["wifi", "internet", "network"], answer: "Connect to 'CampusNet' WiFi with your student credentials. Register your device MAC address via IT portal first. Issues? Contact helpdesk@campus.edu" }
    ];

    function findAnswer(input) {
      const lower = input.toLowerCase();
      const match = faqs.find(faq => faq.keywords.some(k => lower.includes(k)));
      return match ? match.answer : "I'm not sure about that. Try asking about library, fees, timetable, hostel, events, cafeteria, WiFi, or medical center!";
    }

    function addMessage(text, isUser) {
      const messages = document.getElementById('messages');
      const div = document.createElement('div');
      div.className = `message ${isUser ? 'user' : 'bot'}`;
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function sendMessage(text) {
      if (!text.trim()) return;
      addMessage(text, true);
      setTimeout(() => addMessage(findAnswer(text), false), 500);
      document.getElementById('userInput').value = '';
    }

    function handleSubmit(e) {
      e.preventDefault();
      sendMessage(document.getElementById('userInput').value);
    }