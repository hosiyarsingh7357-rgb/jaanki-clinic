/**
 * JAANKI SKIN & LASER CLINIC — AI CHATBOT
 * =========================================
 * Smart, pre-scripted conversational assistant
 * for the clinic website.
 */

'use strict';

// ── Clinic KB ──────────────────────────────────────────────
const CLINIC = {
  name: 'Jaanki Skin & Laser Clinic',
  phone: '+91 92577 22664',
  whatsapp: 'https://wa.me/919257722664',
  location: 'Opposite LIC Office, near Vivekanand Hospital, Bhadra, Rajasthan – 335501',
  timings: 'Open daily — 10:00 AM to 5:00 PM',
  rating: '5⭐',
  instagram: 'https://www.instagram.com/jaankiskinandlaserclinic/',
  facebook: 'https://www.facebook.com/p/Jaanki-Skin-and-Laser-Clinic-100083057814507/',
  specialties: ['Acne Treatment', 'Laser Hair Removal', 'Hair Loss Solutions', 'Pigmentation & Melasma', 'Skin Rejuvenation', 'Allergy & Infection Care', 'Hydrafacial', 'Carbon & Chemical Peels', 'PRP Therapy', 'Tattoo & Acne Scar Removal', 'Vitiligo & Fungal Care', 'Nail Fall Care', 'Radiofrequency Ablator', 'Vampire Facial', 'Mesotherapy'],
};

// ── Intent Patterns ─────────────────────────────────────────
const INTENTS = [
  {
    id: 'greeting',
    patterns: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'good morning', 'good afternoon', 'good evening', 'start'],
    response: () => ({
      text: `Namaste! 🙏 Welcome to **${CLINIC.name}**.\n\nI'm your virtual assistant. How can I help you today? You can ask me about skin problems, hair issues, advanced laser treatments, or clinic information.`,
      quickReplies: ['✨ Hydrafacial', '🧴 Acne Problem', '💆 Hair Fall', '💉 PRP Therapy', '📍 Location & Timings'],
    }),
  },
  {
    id: 'hydrafacial',
    patterns: ['hydrafacial', 'hydra facial', 'glow facial', 'deep clean', 'skin hydration', 'rejuvenation facial'],
    response: () => ({
      text: `Our **Hydrafacial** is a premium treatment for instant glow and deep cleansing! 💧✨\n\nIt effectively:\n• Removes dead skin & impurities\n• Deeply hydrates & nourishes\n• Improves skin texture & tone\n• Reduces fine lines\n\nPerfect for special occasions or regular skin maintenance. Would you like to check availability?`,
      quickReplies: ['📅 Book Now', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'prp',
    patterns: ['prp', 'platelet rich plasma', 'mesotherapy', 'hair regrowth', 'hair injection', 'skin rejuvenation injection'],
    response: () => ({
      text: `**PRP Therapy** is one of our most advanced treatments for hair and skin! 💉💆\n\n• **For Hair:** Stimulates natural hair growth and improves hair density.\n• **For Skin:** Also known as the "Vampire Facial" — it uses your natural growth factors for rejuvenation.\n\nIt is safe, natural, and highly effective. Consult our doctor to see if PRP is right for you.`,
      quickReplies: ['📅 Book Consultation', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'peels',
    patterns: ['peel', 'chemical peel', 'carbon peel', 'carbon laser peel', 'skin peel', 'glycolic peel', 'salicylic peel'],
    response: () => ({
      text: `We offer advanced **Chemical & Carbon Laser Peels** to resurface and refresh your skin! 🧴🌚\n\n• **Carbon Laser Peel:** Best for oil control, large pores, and instant brightness.\n• **Chemical Peels:** Customised for acne, pigmentation, or skin smoothing.\n\nThese treatments give a fresh start to your skin with minimal downtime.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'tattoo_scar',
    patterns: ['tattoo', 'tattoo removal', 'laser tattoo', 'scar', 'acne scar', 'scars', 'rf ablator', 'radiofrequency', 'skin resurfacing'],
    response: () => ({
      text: `We use state-of-the-art technology for **Tattoo & Scar Removal**! 🪄🚫\n\n• **Laser Tattoo Removal:** Safe and effective reduction of ink pigments.\n• **Acne Scar Removal:** Advanced resurfacing to smooth out pitted or raised scars.\n• **Radiofrequency (RF) Ablator:** For precise removal of skin growths and resurfacing.\n\nNumber of sessions depends on the area and depth of the scar or tattoo.`,
      quickReplies: ['📅 Book Evaluation', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'specialized_medical',
    patterns: ['vitiligo', 'white patch', 'white patches', 'fungal', 'fungus', 'itch', 'nail', 'nail fall', 'nail problem', 'urticaria'],
    response: () => ({
      text: `We provide specialized care for chronic and medical skin/nail conditions. 🛡️🩺\n\nOur expertise includes:\n• **Vitiligo Care:** Advanced protocols for white patch management.\n• **Fungal Infection:** Effective treatment for stubborn skin & nail fungus.\n• **Nail Fall Care:** Diagnosis and nutrition-based hair/nail restoration.\n• **Urticaria & Allergy:** Long-term relief from hives and chronic itching.\n\nPlease visit for a clinical evaluation by our doctors.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '📍 Get Location'],
    }),
  },
  {
    id: 'acne',
    patterns: ['acne', 'pimple', 'pimples', 'breakout', 'zit', 'skin problem', 'face problem', 'skin issue'],
    response: () => ({
      text: `Acne is a very common concern — and it is very treatable! 😊\n\nAt **${CLINIC.name}**, we offer personalised acne treatment based on your skin type, including:\n• Deep cleansing facials\n• Chemical peels\n• Targeted topical therapies\n• Laser acne treatment\n\nResults are best with a proper consultation. I recommend visiting us for a thorough evaluation. Would you like to book?`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'pigmentation',
    patterns: ['pigmentation', 'dark spot', 'dark spots', 'uneven skin', 'melasma', 'sun tan', 'tan', 'whitening', 'fairness', 'blemish', 'blemishes'],
    response: () => ({
      text: `Pigmentation and dark spots can be effectively treated! ✨\n\nWe offer advanced treatments including:\n• Laser pigmentation removal\n• Chemical peels\n• Brightening facials\n• Targeted skin lightening therapies\n\nThe right treatment depends on your skin type and the type of pigmentation. Please visit our clinic for a proper consultation.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'hair_fall',
    patterns: ['hair fall', 'hair loss', 'hairfall', 'thinning hair', 'bald', 'baldness', 'alopecia', 'dandruff', 'hair problem', 'scalp'],
    response: () => ({
      text: `Hair loss can be stressful, but most cases are very treatable! 💆\n\nAt **${CLINIC.name}**, we provide:\n• PRP (Platelet-Rich Plasma) therapy\n• Medicated hair loss treatments\n• Scalp health analysis\n• Anti-dandruff treatments\n• Nutritional deficiency assessment\n\nEarly treatment gives the best results. Please consult our doctor for an accurate diagnosis and personalised plan.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '🔬 Laser Treatments', '❓ Other Concerns'],
    }),
  },
  {
    id: 'laser',
    patterns: ['laser', 'laser hair removal', 'laser treatment', 'hair removal', 'permanent hair removal', 'laser skin', 'ipl'],
    response: () => ({
      text: `Laser treatments are our specialty! ⚡\n\nWe offer:\n• **Laser Hair Removal** — Permanent reduction for face & body\n• **Laser Skin Rejuvenation** — For dull, aging skin\n• **Laser Pigmentation Removal** — For spots & uneven tone\n• **Laser Acne Treatment** — For stubborn acne\n\nAll our laser procedures use certified, advanced technology — safe for Indian skin tones. How many sessions are needed depends on your evaluation.`,
      quickReplies: ['📅 Book Consultation', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'skin_rejuvenation',
    patterns: ['anti aging', 'anti-aging', 'wrinkle', 'wrinkles', 'fine lines', 'skin glow', 'glowing skin', 'dull skin', 'rejuvenation', 'facial', 'face glow'],
    response: () => ({
      text: `Achieve youthful, radiant skin with our rejuvenation treatments! 🌟\n\nWe offer:\n• Laser skin rejuvenation\n• Micro-needling\n• Advanced facials & clean-up\n• Anti-aging therapies\n• Hydration treatments\n\nThese are safe, effective and give visible results. Consult our doctor to find the best plan for your skin.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'allergy',
    patterns: ['allergy', 'allergies', 'rash', 'itching', 'eczema', 'psoriasis', 'fungal', 'infection', 'redness', 'skin rash', 'urticaria', 'hives'],
    response: () => ({
      text: `Skin allergies and infections need prompt and proper care. 🛡️\n\nOur doctors are experienced in treating:\n• Skin allergies & hives\n• Fungal infections\n• Eczema & dermatitis\n• Psoriasis\n• Bacterial skin infections\n\nPlease do not self-medicate. Visit our clinic for a proper diagnosis and safe treatment.`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now', '❓ Other Concerns'],
    }),
  },
  {
    id: 'timings',
    patterns: ['timing', 'timings', 'time', 'hours', 'open', 'close', 'when', 'schedule', 'working hours', 'clinic hours', 'open today'],
    response: () => ({
      text: `🕐 **Clinic Timings:**\n\nWe are **open daily from 10:00 AM to 5:00 PM**.\n\nYou can walk in anytime during working hours or call us to confirm your slot:\n📞 **${CLINIC.phone}**`,
      quickReplies: ['📅 Book Appointment', '📍 Get Location', '📞 Call Now'],
    }),
  },
  {
    id: 'location',
    patterns: ['location', 'address', 'where', 'directions', 'map', 'how to reach', 'near', 'bhadra', 'reach'],
    response: () => ({
      text: `📍 **Clinic Location:**\n\n${CLINIC.location}\n\nLandmark: Near Vivekanand Hospital, Opposite LIC Office.\n\nYou can call us for directions: 📞 **${CLINIC.phone}**`,
      quickReplies: ['🗺️ Open in Maps', '📞 Call Now', '📅 Book Appointment'],
    }),
  },
  {
    id: 'cost',
    patterns: ['cost', 'price', 'fee', 'fees', 'charge', 'charges', 'rate', 'rates', 'how much', 'expensive', 'affordable', 'consultation fee'],
    response: () => ({
      text: `Treatment costs vary depending on the specific procedure and the number of sessions required.\n\nFor accurate pricing:\n📞 Call us: **${CLINIC.phone}**\n💬 Or WhatsApp us for a quick response\n\nWe offer personalised, affordable treatment plans. Our doctor will guide you after evaluation.`,
      quickReplies: ['📞 Call Now', '💬 WhatsApp', '📅 Book Consultation'],
    }),
  },
  {
    id: 'appointment',
    patterns: ['appointment', 'book', 'booking', 'consult', 'consultation', 'visit', 'meet', 'doctor', 'schedule appointment', 'fix appointment'],
    response: () => ({
      text: `Great decision! 😊 Booking an appointment is easy:\n\n**Option 1:** WhatsApp us directly (fastest!)\n**Option 2:** Call us at ${CLINIC.phone}\n**Option 3:** Walk in anytime before 5 PM\n\nOur friendly staff will help you get the earliest available slot!`,
      quickReplies: ['💬 Book via WhatsApp', '📞 Call Now'],
    }),
  },
  {
    id: 'contact',
    patterns: ['contact', 'phone', 'number', 'call', 'whatsapp', 'reach you', 'how to contact'],
    response: () => ({
      text: `You can reach us through:\n\n📞 **Call:** ${CLINIC.phone}\n💬 **WhatsApp:** ${CLINIC.phone}\n📍 **Visit:** ${CLINIC.location}\n\nWe respond quickly on WhatsApp! Feel free to message anytime.`,
      quickReplies: ['📞 Call Now', '💬 WhatsApp'],
    }),
  },
  {
    id: 'services',
    patterns: ['service', 'services', 'treatment', 'treatments', 'what do you treat', 'what do you offer', 'specialisation', 'specialization'],
    response: () => ({
      text: `We offer a full range of skin & hair treatments at **${CLINIC.name}**:\n\n${CLINIC.specialties.map(s => `• ${s}`).join('\n')}\n\nAll treatments are performed by experienced doctors using advanced equipment.`,
      quickReplies: ['🧴 Skin Problems', '💆 Hair Issues', '⚡ Laser Treatments', '📅 Book Now'],
    }),
  },
  {
    id: 'rating',
    patterns: ['rating', 'review', 'reviews', 'trusted', 'experience', 'good', 'best', 'why choose', 'recommend'],
    response: () => ({
      text: `We're proud to be rated **${CLINIC.rating}** by our patients! 🌟\n\nTrusted by **10,000+ happy patients** across Bhadra and nearby areas!\n\nWhy patients choose us:\n✅ Experienced, qualified doctors\n✅ Advanced laser technology\n✅ Friendly & caring staff\n✅ Clean & hygienic environment\n✅ Personalised treatment plans\n✅ Affordable pricing\n\nYour trust is our biggest reward. 🙏`,
      quickReplies: ['📅 Book Appointment', '📞 Call Now'],
    }),
  },
  {
    id: 'thanks',
    patterns: ['thank', 'thanks', 'thank you', 'thankyou', 'helpful', 'great', 'nice', 'awesome', 'perfect'],
    response: () => ({
      text: `You're very welcome! 😊🙏\n\nWe're always here to help. Feel free to ask anything else or visit us at the clinic.\n\nHave a beautiful day! 🌸`,
      quickReplies: ['📅 Book Appointment', '❓ More Questions'],
    }),
  },
  {
    id: 'social',
    patterns: ['social', 'facebook', 'instagram', 'fb', 'ig', 'follow', 'online', 'connect', 'page', 'updates'],
    response: () => ({
      text: `Connect with us on social media for latest updates, results, and skin care tips! 📱✨\n\n📸 **Instagram:** [Visit Profile](${CLINIC.instagram})\n🔵 **Facebook:** [Visit Page](${CLINIC.facebook})\n\nFollow us to stay updated with our latest treatments and offers!`,
      quickReplies: ['📸 Instagram', '🔵 Facebook', '📅 Book Appointment'],
    }),
  },
];

// ── Quick Reply Action Map ──────────────────────────────────
const QR_ACTIONS = {
  '📅 Book Appointment': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.', '_blank'),
  '📅 Book Consultation': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation.', '_blank'),
  '📅 Book via WhatsApp': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.', '_blank'),
  '💬 Book via WhatsApp': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.', '_blank'),
  '💬 WhatsApp': () => window.open('https://wa.me/919257722664', '_blank'),
  '📞 Call Now': () => window.location.href = 'tel:+919257722664',
  '🗺️ Open in Maps': () => window.open('https://maps.google.com/?q=Bhadra+Rajasthan+335501', '_blank'),
  '📍 Get Location': () => showBotResponse({ text: `📍 **Location:** ${CLINIC.location}\n\nCall us for exact directions: 📞 ${CLINIC.phone}`, quickReplies: ['🗺️ Open in Maps', '📞 Call Now'] }),
  '🧴 Acne Problem': () => triggerIntent('acne'),
  '💆 Hair Fall': () => triggerIntent('hair_fall'),
  '⚡ Laser Treatment': () => triggerIntent('laser'),
  '⚡ Laser Treatments': () => triggerIntent('laser'),
  '🔬 Laser Treatments': () => triggerIntent('laser'),
  '🧴 Skin Problems': () => triggerIntent('services'),
  '💆 Hair Issues': () => triggerIntent('hair_fall'),
  '📍 Location & Timings': () => triggerIntent('location'),
  '❓ Other Concerns': () => showBotResponse({ text: 'Of course! Feel free to ask about any skin, hair, or laser concern. What would you like to know? 😊', quickReplies: ['🧴 Acne Problem', '💆 Hair Fall', '⚡ Laser Treatment', '📍 Location & Timings'] }),
  '❓ More Questions': () => showBotResponse({ text: 'Sure! What else would you like to know? 😊', quickReplies: ['🧴 Skin Problems', '💆 Hair Issues', '⚡ Laser Treatments', '📍 Location & Timings'] }),
  '✨ Hydrafacial': () => triggerIntent('hydrafacial'),
  '💉 PRP Therapy': () => triggerIntent('prp'),
  '📅 Book Now': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.', '_blank'),
  '📅 Book Evaluation': () => window.open('https://wa.me/919257722664?text=Hello%2C%20I%20would%20like%20to%20book%20an%20evaluation%20for%20tattoo/scars.', '_blank'),
  '📸 Instagram': () => window.open(CLINIC.instagram, '_blank'),
  '🔵 Facebook': () => window.open(CLINIC.facebook, '_blank'),
};

// ── DOM References ──────────────────────────────────────────
const chatWindow = document.getElementById('chat-window');
const chatBubble = document.getElementById('chat-bubble');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatSuggestions = document.getElementById('chat-suggestions');

let chatOpen = false;
let welcomeSent = false;

// ── Open / Close ────────────────────────────────────────────
function openChat() {
  chatOpen = true;
  chatWindow.classList.add('open');
  chatBubble.setAttribute('aria-expanded', 'true');
  chatInput.focus();

  if (!welcomeSent) {
    welcomeSent = true;
    const welcome = INTENTS.find(i => i.id === 'greeting');
    setTimeout(() => showBotResponse(welcome.response()), 400);
  }
}

function closeChat() {
  chatOpen = false;
  chatWindow.classList.remove('open');
  chatBubble.setAttribute('aria-expanded', 'false');
}

chatBubble.addEventListener('click', () => chatOpen ? closeChat() : openChat());
chatClose.addEventListener('click', closeChat);

// ── Messaging ───────────────────────────────────────────────
function getTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function addUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'msg user';
  div.setAttribute('role', 'listitem');
  div.innerHTML = `
    <div class="msg-bubble">${escapeHtml(text)}</div>
    <div class="msg-time">${getTime()}</div>
  `;
  chatMessages.appendChild(div);
  scrollToBottom();
}

function showTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.id = 'typing-msg';
  div.setAttribute('aria-label', 'Assistant is typing');
  div.innerHTML = `
    <div class="typing-indicator" aria-hidden="true">
      <span></span><span></span><span></span>
    </div>
  `;
  chatMessages.appendChild(div);
  scrollToBottom();
  return div;
}

function removeTypingIndicator() {
  const el = document.getElementById('typing-msg');
  if (el) el.remove();
}

function showBotResponse(response) {
  const typingEl = showTypingIndicator();

  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    removeTypingIndicator();

    const formattedText = formatBotText(response.text);
    const div = document.createElement('div');
    div.className = 'msg bot';
    div.setAttribute('role', 'listitem');

    let html = `<div class="msg-bubble">${formattedText}</div>`;
    html += `<div class="msg-time">${getTime()}</div>`;

    if (response.quickReplies && response.quickReplies.length) {
      html += `<div class="quick-replies" role="group" aria-label="Quick reply options">`;
      response.quickReplies.forEach(qr => {
        html += `<button class="qr-chip" onclick="handleQuickReply('${escapeAttr(qr)}')">${escapeHtml(qr)}</button>`;
      });
      html += `</div>`;
    }

    div.innerHTML = html;
    chatMessages.appendChild(div);
    scrollToBottom();
  }, delay);
}

function handleQuickReply(text) {
  addUserMessage(text);
  if (QR_ACTIONS[text]) {
    const action = QR_ACTIONS[text];
    // Check if it's a navigation action (not returning a response)
    if (text.includes('Call') || text.includes('WhatsApp') || text.includes('Book') || text.includes('Maps')) {
      action();
    } else {
      action();
    }
  } else {
    processUserInput(text);
  }
}

function triggerIntent(id) {
  const intent = INTENTS.find(i => i.id === id);
  if (intent) showBotResponse(intent.response());
}

function processUserInput(text) {
  const clean = text.toLowerCase().trim();

  for (const intent of INTENTS) {
    if (intent.patterns.some(p => clean.includes(p))) {
      showBotResponse(intent.response());
      return;
    }
  }

  // Fallback
  showBotResponse({
    text: `Thank you for your message! 😊\n\nFor accurate information, I recommend:\n📞 Calling us at **${CLINIC.phone}**\n💬 Or messaging on WhatsApp.\n\nOur doctors will be happy to help!`,
    quickReplies: ['📞 Call Now', '💬 WhatsApp', '📅 Book Appointment'],
  });
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  addUserMessage(text);
  processUserInput(text);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

// ── Automatic Suggestions ──────────────────────────────────
chatInput.addEventListener('input', () => {
  const val = chatInput.value.toLowerCase().trim();
  
  if (val.length < 1) {
    chatSuggestions.classList.remove('active');
    return;
  }

  const matches = CLINIC.specialties.filter(s => s.toLowerCase().includes(val));
  
  if (matches.length > 0) {
    renderSuggestions(matches);
    chatSuggestions.classList.add('active');
  } else {
    chatSuggestions.classList.remove('active');
  }
});

function renderSuggestions(matches) {
  chatSuggestions.innerHTML = '';
  matches.forEach(m => {
    const btn = document.createElement('button');
    btn.className = 'suggestion-chip';
    btn.innerHTML = escapeHtml(m);
    btn.onclick = () => {
      chatInput.value = m;
      sendMessage();
      chatSuggestions.classList.remove('active');
    };
    chatSuggestions.appendChild(btn);
  });
}

// ── Helpers ─────────────────────────────────────────────────
function scrollToBottom() {
  setTimeout(() => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 50);
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function escapeAttr(str) {
  return str.replace(/'/g, "\\'");
}

function formatBotText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

// ── Auto-open chat with delay (UX) ──────────────────────────
setTimeout(() => {
  if (!welcomeSent) {
    // Show notification pulse to invite user
    chatBubble.querySelector('.notif').style.display = 'block';
  }
}, 3000);
