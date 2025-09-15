import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { v4 as uuidv4 } from 'uuid'; // <-- CORRECTED IMPORT STATEMENT

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const navItems = [
    { name: 'Home', link: '#' },
    {
      name: 'Institute',
      dropdown: [
        { name: 'About Us', link: '#' },
        { name: 'Vision & Mission', link: '#' },
        { name: 'Administration', link: '#' },
        { name: 'Gallery', link: '#' },
      ],
    },
    {
      name: 'Academics',
      dropdown: [
        { name: 'Departments', link: '#' },
        { name: 'Academic Calendar', link: '#' },
        { name: 'Rules & Regulation', link: '#' },
        { name: 'Scholarship', link: '#' },
      ],
    },
    { name: 'Admissions', link: '#' },
    { name: 'Contact', link: '#' },
  ];

  const notices = {
    title: 'Notice',
    items: [
      { text: 'Mid-Semester Examination Schedule July-Dec 2025', date: '14 Sept 2025' },
      { text: 'Notice for Student Office Bearers of Student Activity Club', date: '28 Aug 2025' },
    ],
  };

  const events = {
    title: 'Events',
    items: [
      { text: 'Entrepreneurship for India\'s Sustainable Future', date: '10-11-2025 - 15-11-2025' },
      { text: 'GIAN course on Heat Stress - Climate Adaptation', date: '01-12-2025 - 05-12-2025' },
    ],
  };
  
  const academicNotices = {
    title: 'Academic Notices',
    items: [
        { text: 'National Sports Day Celebration 2025', date: '28 Aug 2025' },
        { text: 'Visvesvaraya Post-Doctoral Fellowship (AY-2025-26)', date: '25 Aug 2025' },
    ]
  };


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      setTimeout(() => {
        setMessages([
          {
            id: uuidv4(),
            text: "Hello 👋 I'm your college assistant. I can help you with admissions, courses, fees, results, placements, and more. What would you like to know?",
            sender: 'bot',
          },
        ]);
      }, 500);
    }
  }, [isChatOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  const handleFormSubmit = async (event) => {
    event.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: uuidv4(), text: inputValue, sender: 'user' };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputValue('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text }),
      });
      const data = await response.json();
      const botMessage = { id: uuidv4(), text: data.reply, sender: 'bot' };
      
      setTimeout(() => {
        setMessages((prevMessages) => [...prevMessages, botMessage]);
      }, 500);

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = { id: uuidv4(), text: "Sorry, I'm having trouble connecting. Please try again.", sender: 'bot' };
      setTimeout(() => {
        setMessages((prevMessages) => [...prevMessages, errorMessage]);
      }, 500);
    }
  };
  
  const NoticeBoard = ({ title, items }) => (
    <div className="notice-board">
      <div className="notice-header">
        <h3>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
          {title}
        </h3>
        <a href="#">View all</a>
      </div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <a href="#">{item.text}</a>
            <span className="date">{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  
  const NavItem = ({ item }) => (
    <li className={item.dropdown ? 'dropdown' : ''}>
      <a href={item.link}>{item.name}</a>
      {item.dropdown && (
        <ul className="dropdown-menu">
          {item.dropdown.map((subItem, index) => (
            <li key={index}><a href={subItem.link}>{subItem.name}</a></li>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <div className="landing-page">
       <header className="landing-header">
        <div className="logo">
          <img src="https://www.nitp.ac.in/static/logo512-5a74843818eAB7D3de40b05b58309531.png" alt="University Logo" />
          <div>
            <h1>National Institute of Technology, Patna</h1>
            <h2>राष्ट्रीय प्रौद्योगिकी संस्थान, पटना</h2>
          </div>
        </div>
        <nav className="main-nav">
          <ul>
            {navItems.map((item, index) => <NavItem key={index} item={item} />)}
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="animate-fade-in-down">Empowering Minds, Engineering the Future</h2>
            <p className="animate-fade-in-up">An Institute of National Importance, fostering innovation and excellence since 1886.</p>
            <button className="cta-button animate-fade-in-up" onClick={() => setIsChatOpen(true)}>Ask Our AI Assistant</button>
          </div>
        </section>

        <section className="main-content">
          <NoticeBoard title={notices.title} items={notices.items} />
          <NoticeBoard title={events.title} items={events.items} />
          <NoticeBoard title={academicNotices.title} items={academicNotices.items} />
        </section>
      </main>

       <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-col">
            <h3>Contact Us</h3>
            <p>National Institute of Technology Patna</p>
            <p>Ashok Rajpath, Patna - 800005</p>
            <p>Email: info@nitp.ac.in</p>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <a href="#">Admissions</a>
            <a href="#">Departments</a>
            <a href="#">Campus Life</a>
            <a href="#">Library</a>
          </div>
          <div className="footer-col">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#">FB</a> <a href="#">TW</a> <a href="#">LN</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} National Institute of Technology, Patna. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Chatbot UI */}
      {!isChatOpen && (
        <button className="chat-toggle-button" onClick={() => setIsChatOpen(true)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </button>
      )}

      <div className={`chat-container ${isChatOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div>
            <h2>Campus Connect</h2>
            <p>Your AI-Powered Assistant</p>
          </div>
          <button className="close-chat-button" onClick={() => setIsChatOpen(false)}>&times;</button>
        </div>
        <div className="messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender}`}>
               {msg.sender === 'bot' && <div className="avatar">🤖</div>}
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form className="input-form" onSubmit={handleFormSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
          />
          <button type="submit">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;

