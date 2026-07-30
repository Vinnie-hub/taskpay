const onlineCountEl = document.getElementById("onlineCount");
      (function() {
        // Loader
        window.addEventListener('load', function() {
          setTimeout(function() {
            document.getElementById('loader').classList.add('done');
          }, 600);
        });

        // Update copyright year
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // Online count
        function updateOnlineCount() {
          const base = 2600 + Math.floor(Math.random() * 600);
          onlineCountEl.textContent = base.toLocaleString();
        }
        setInterval(updateOnlineCount, 5000);
        updateOnlineCount();

        // Calculator
        const cChats = document.getElementById('cChats');
        const cRate = document.getElementById('cRate');
        const cResult = document.getElementById('cResult');
        const cChatsV = document.getElementById('cChatsV');
        const cRateV = document.getElementById('cRateV');

        function updateCalc() {
          const ch = parseInt(cChats.value) || 1;
          const rt = parseInt(cRate.value) || 2;
          cResult.textContent = '$' + (ch * rt * 30).toLocaleString();
          cChatsV.textContent = ch;
          cRateV.textContent = '$' + rt;
        }
        cChats.addEventListener('input', updateCalc);
        cRate.addEventListener('input', updateCalc);
        updateCalc();

        // FAQ 
        const faqs = [
          { q: 'How do I get paid?', a: 'Once your balance reaches the $5 minimum, withdraw via PayPal, bank transfer, M-Pesa, MTN Money, or Airtel Money. Payments process within 2 hours with zero withdrawal fees.' },
          { q: 'What are the 5 ways to earn?', a: 'Per hour (auto-tracked), per message (every reply), per completed session (flat fee), voluntary tips from clients, and daily rewards for consistent activity.' },
          { q: 'How much can I realistically earn per month?', a: 'Results vary by activity. Members doing 3–5 chats daily typically earn $50–$200/month. Highly active members can earn $200–$350/month. Base rate is $2–$8 per hour.' },
          { q: 'What kinds of chats will I have?', a: 'Culture, travel, daily life, companionship, and advice — with clients from UK, USA, Canada, Qatar, Malaysia and more. All chats are friendly, text-only, and appropriate.' },
          { q: 'How much time do I need to commit?', a: "There's no minimum. One 30-minute chat or several hours daily — you set your own schedule." },
          { q: 'Why is there a registration fee?', a: 'The small one-time fee covers verification, platform setup, and access costs. Most active members recover it within their first week of chatting.' },
          { q: 'Is this legitimate?', a: 'Yes. TaskPay is registered in Kenya and operates across multiple African countries. We\'ve paid out over $890K to verified earners.' }
        ];
        const faqList = document.getElementById('faqList');
        faqs.forEach(f => {
          const item = document.createElement('div');
          item.className = 'faq-item';
          item.innerHTML = `<div class="question">${f.q} <i class="fas fa-chevron-down"></i></div><div class="answer">${f.a}</div>`;
          const q = item.querySelector('.question');
          const a = item.querySelector('.answer');
          q.addEventListener('click', function() {
            const open = a.classList.contains('open');
            document.querySelectorAll('.faq-item .answer').forEach(el => el.classList.remove('open'));
            document.querySelectorAll('.faq-item .question').forEach(el => el.classList.remove('active'));
            if (!open) { a.classList.add('open'); q.classList.add('active'); }
          });
          faqList.appendChild(item);
        });

        // Legal modal
        const legalData = {
          terms: { 
            title: 'Terms of Service', 
            lastUpdated: 'January 15, 2026',
            sections: [
              {
                title: '1. Acceptance of Terms',
                content: 'By registering for and using TaskPay services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our platform.'
              },
              {
                title: '2. Eligibility Requirements',
                content: 'You must be at least 18 years of age and capable of forming legally binding contracts. You must provide accurate, current, and complete registration information. TaskPay reserves the right to verify your identity and eligibility at any time.',
                list: [
                  'Must be 18 years or older',
                  'Valid government-issued ID may be required',
                  'One account per individual',
                  'Must not have been previously banned from TaskPay'
                ]
              },
              {
                title: '3. Account Registration & Activation Fee',
                content: 'A one-time activation fee is required to access TaskPay earning features. This fee covers identity verification, platform setup, and access to our global client network. This is not a subscription — there are no recurring charges.',
                highlight: 'The one-time activation fee is non-refundable once your account has been activated and you have accessed the platform. Most active members recover this cost within their first week of chatting.'
              },
              {
                title: '4. Code of Conduct',
                content: 'All chatters must maintain professional and respectful communication at all times. Harassment, discrimination, or inappropriate behavior will result in immediate account termination.',
                list: [
                  'Be respectful and courteous to all clients',
                  'Keep all conversations within the TaskPay platform',
                  'Do not share personal contact information',
                  'Do not engage in harassment or discrimination',
                  'Report any suspicious behavior immediately'
                ]
              },
              {
                title: '5. Payment & Withdrawal Policies',
                content: 'Earnings are calculated based on hourly rates, per-message rates, session completions, tips, and daily rewards. Minimum withdrawal is $5 USD or equivalent in local currency.',
                list: [
                  'Minimum withdrawal: $5 USD',
                  'Processing time: Within 2 hours',
                  'Zero withdrawal fees',
                  'Available methods: M-Pesa, PayPal, Bank Transfer, MTN Money, Airtel Money',
                  'Daily payout available'
                ]
              }
            ]
          },
          privacy: { 
            title: 'Privacy Policy', 
            lastUpdated: 'January 10, 2026',
            sections: [
              {
                title: '1. Information We Collect',
                content: 'We collect only information necessary to provide and improve our services. This includes registration data, payment information, and platform activity metrics.',
                list: [
                  'Full name and contact information',
                  'Payment details for withdrawals',
                  'Chat activity and engagement metrics',
                  'Device and browser information for security'
                ]
              },
              {
                title: '2. How We Use Your Data',
                content: 'Your data is used strictly for platform operation, payment processing, security verification, and service improvement. We do not use your data for any undisclosed purposes.',
                list: [
                  'Account verification and security',
                  'Processing your earnings and withdrawals',
                  'Customer support and communication',
                  'Platform improvement and analytics'
                ]
              },
              {
                title: '3. Data Protection & Security',
                content: 'We employ industry-standard security measures to protect your personal information. All data transmission is encrypted using 256-bit SSL technology.',
                highlight: 'We NEVER sell, rent, or share your personal data with third parties for marketing purposes. Your privacy is our priority.'
              },
              {
                title: '4. Your Rights',
                content: 'You have full rights to access, correct, download, or delete your personal data at any time. Contact our support team to exercise these rights.',
                list: [
                  'Right to access your data',
                  'Right to correct inaccurate data',
                  'Right to delete your account and data',
                  'Right to data portability',
                  'Right to withdraw consent'
                ]
              }
            ]
          },
          disclaimer: { 
            title: 'Earnings Disclaimer', 
            lastUpdated: 'January 20, 2026',
            sections: [
              {
                title: '1. Realistic Earnings Expectations',
                content: 'TaskPay provides a platform for earning through chatting and online engagement. Results vary significantly based on individual effort, time commitment, and conversation quality.',
                highlight: 'Most active members (3-5 chats daily) typically earn $50-$200 per month. Highly dedicated members can earn $200-$350+ monthly. These are real averages from our platform data.'
              },
              {
                title: '2. Factors Affecting Your Earnings',
                content: 'Multiple factors influence your earning potential on TaskPay. Understanding these can help you maximize your income.',
                list: [
                  'Number of hours invested daily/weekly',
                  'Quality and engagement level of conversations',
                  'Number of earning methods utilized',
                  'Consistency and streak maintenance',
                  'Client satisfaction and tip potential',
                  'Peak hours and demand fluctuations'
                ]
              },
              {
                title: '3. No Income Guarantees',
                content: 'TaskPay does not guarantee any specific income level. The platform provides earning opportunities, but actual results depend entirely on your individual effort, skills, and market demand. The registration fee covers platform access and verification only.',
                list: [
                  'No guaranteed minimum income',
                  'Earnings vary by individual performance',
                  'Registration fee is for platform access',
                  'Past performance does not guarantee future results'
                ]
              },
              {
                title: '4. Success Stories & Transparency',
                content: 'We showcase real member testimonials and earnings to provide transparency. However, these examples should not be considered as promises or guarantees of what you will earn. They represent what is possible with dedication and consistency.'
              }
            ]
          }
        };

        window.openLegal = function(type) {
          const data = legalData[type];
          if (!data) return;

          // Create overlay
          const overlay = document.createElement('div');
          overlay.className = 'legal-modal-overlay';
          
          // Build modal content
          let sectionsHTML = '';
          data.sections.forEach(section => {
            sectionsHTML += `
              <div class="content-section">
                <h3>${section.title}</h3>
                <p>${section.content}</p>
                ${section.list ? `
                  <ul>
                    ${section.list.map(item => `<li>${item}</li>`).join('')}
                  </ul>
                ` : ''}
                ${section.highlight ? `
                  <div class="highlight-box">
                    <p>💡 ${section.highlight}</p>
                  </div>
                ` : ''}
              </div>
            `;
          });

          // Create modal
          const modal = document.createElement('div');
          modal.className = 'legal-modal';
          modal.innerHTML = `
            <button class="modal-close" onclick="this.closest('.legal-modal-overlay').remove()">
              <i class="fas fa-times"></i>
            </button>
            <h2>${data.title}</h2>
            <div class="last-updated">
              <i class="far fa-calendar-alt"></i>
              Last updated: ${data.lastUpdated}
            </div>
            ${sectionsHTML}
            <div class="modal-footer">
              <div class="contact-info">
                Questions? Contact us at <a href="mailto:taskchatpay@gmail.com">taskchatpay@gmail.com</a>
              </div>
              <button class="btn btn-primary" onclick="this.closest('.legal-modal-overlay').remove()">
                <i class="fas fa-check"></i> I Understand
              </button>
            </div>
          `;

          overlay.appendChild(modal);
          document.body.appendChild(overlay);

          // Close on overlay click
          overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
              overlay.style.opacity = '0';
              setTimeout(() => overlay.remove(), 300);
            }
          });

          // Close on Escape key
          const escapeHandler = function(e) {
            if (e.key === 'Escape') {
              overlay.style.opacity = '0';
              setTimeout(() => overlay.remove(), 300);
              document.removeEventListener('keydown', escapeHandler);
            }
          };
          document.addEventListener('keydown', escapeHandler);

          // Prevent body scroll
          document.body.style.overflow = 'hidden';
          
          // Restore body scroll on close
          const observer = new MutationObserver(() => {
            if (!document.contains(overlay)) {
              document.body.style.overflow = '';
              observer.disconnect();
            }
          });
          observer.observe(document.body, { childList: true });
        };

        // Cookie
        const hasCk = () => { try { return !!localStorage.getItem('TaskPay_ck'); } catch { return true; } };
        const setCk = v => { try { localStorage.setItem('TaskPay_ck', v); } catch {} };
        if (!hasCk()) setTimeout(() => { document.getElementById('cookieBar').classList.add('show'); }, 3000);
        document.getElementById('cookieOk').addEventListener('click', function() { setCk('true'); document.getElementById('cookieBar').classList.remove('show'); });
        document.getElementById('cookieNo').addEventListener('click', function() { setCk('false'); document.getElementById('cookieBar').classList.remove('show'); });

        // Mobile hamburger
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.querySelector('.nav-links');
        hamburger.addEventListener('click', function() {
          const isOpen = navLinks.style.display === 'flex';
          navLinks.style.display = isOpen ? 'none' : 'flex';
          navLinks.style.flexDirection = 'column';
          navLinks.style.position = 'absolute';
          navLinks.style.top = '70px';
          navLinks.style.left = '0';
          navLinks.style.right = '0';
          navLinks.style.background = 'rgba(15,23,42,0.98)';
          navLinks.style.padding = '1.5rem';
          navLinks.style.gap = '0.5rem';
          navLinks.style.borderTop = '1px solid rgba(255,255,255,0.06)';
        });
        // Close on link click
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.addEventListener('click', function() {
            navLinks.style.display = 'none';
          });
        });
      })();