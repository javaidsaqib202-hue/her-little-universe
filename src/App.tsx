
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  Sparkles,
  Flower2,
  ArrowRight,
  Stars,
  Image as ImageIcon,
  MessageCircle,
  Clock,
  Feather,
} from 'lucide-react'

import herPhoto from './assets/images/her.jpg'
import myPhoto from './assets/images/me.jpg'
import togetherPhoto from './assets/images/together.jpg'
import coupleCharacters from './assets/images/couple-characters-animated.gif'
import letterGirl from './assets/images/letter-girl.png'
import './App.css'
import './romantic-experience.css'

type Screen = 'welcome' | 'letter' | 'memories' | 'talk' | 'response' | 'sorry'

const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 8) % 100}%`,
  delay: `${(i % 7) * -1.8}s`,
  duration: `${12 + (i % 6) * 2}s`,
  size: `${12 + (i % 4) * 5}px`,
}))

const memories = [
  {
    id: 1,
    title: 'Her little world',
    subtitle: 'A smile worth remembering',
    label: 'HER PORTRAIT',
    className: 'photo-her',
    image: herPhoto,
    alt: 'Her portrait',
  },
  {
    id: 2,
    title: 'A part of this story',
    subtitle: 'Someone who cares deeply',
    label: 'MY PORTRAIT',
    className: 'photo-me',
    image: myPhoto,
    alt: 'My portrait',
  },
  {
    id: 3,
    title: 'Our little moments',
    subtitle: 'Memories made a little more special',
    label: 'TOGETHER',
    className: 'photo-together',
    image: togetherPhoto,
    alt: 'Our photo together',
  },
]

function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [response, setResponse] = useState<'talk' | 'time' | null>(null)
  const [letterOpened, setLetterOpened] = useState(false)
  const [envelopeOpening, setEnvelopeOpening] = useState(false)
  const [sorryOpened, setSorryOpened] = useState(false)

  return (
    <main className="universe">
      <div className="ambient-glow glow-one" />
      <div className="ambient-glow glow-two" />

      <div className="petal-layer" aria-hidden="true">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              fontSize: petal.size,
            }}
          >
            {petal.id % 3 === 0 ? '✿' : '♡'}
          </span>
        ))}
      </div>

      <div className="sparkle-layer" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="tiny-sparkle"
            style={{
              left: `${(i * 29 + 12) % 95}%`,
              top: `${(i * 43 + 8) % 90}%`,
              animationDelay: `${i * 0.35}s`,
            }}
          >
            ✧
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* WELCOME SCREEN */}
        {screen === 'welcome' && (
          <motion.section
            key="welcome"
            className="welcome-screen"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="top-decoration"
              initial={{ y: -25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <Flower2 size={19} strokeWidth={1.3} />
              <span>A LITTLE WORLD MADE WITH LOVE</span>
              <Flower2 size={19} strokeWidth={1.3} />
            </motion.div>

            <motion.div
              className="welcome-character"
              initial={{ opacity: 0, y: 35, scale: 0.88 }}
              animate={{ opacity: 1, y: [0, -9, 0], scale: 1 }}
              transition={{
                opacity: { delay: 0.5, duration: 1 },
                scale: { delay: 0.5, duration: 1 },
                y: {
                  delay: 1.5,
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              <img
                src={coupleCharacters}
                alt="Illustrated couple in a romantic moment"
                fetchPriority="high"
              />
              <span className="welcome-character-sparkle sparkle-one">✧</span>
              <span className="welcome-character-sparkle sparkle-two">♡</span>
            </motion.div>

            <motion.div
              className="heart-emblem"
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.7,
                type: 'spring',
                stiffness: 130,
                damping: 12,
              }}
            >
              <div className="heart-ring ring-one" />
              <div className="heart-ring ring-two" />
              <Heart
                className="main-heart"
                size={43}
                strokeWidth={1.2}
                fill="currentColor"
              />
              <Sparkles className="heart-sparkle" size={17} />
            </motion.div>

            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              SOME THINGS DESERVE THEIR OWN LITTLE UNIVERSE
            </motion.p>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1 }}
            >
              Her Little
              <br />
              <span>Universe</span>
              <span className="title-period">.</span>
            </motion.h1>

            <motion.div
              className="title-divider"
              initial={{ width: 0 }}
              animate={{ width: 90 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <span />
              <Heart size={13} fill="currentColor" />
              <span />
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.8 }}
            >
              A little place filled with memories,
              <br />
              feelings, and words from my heart.
            </motion.p>

            <motion.button
              className="enter-button"
              onClick={() => {
                setEnvelopeOpening(false)
                setLetterOpened(false)
                setScreen('letter')
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ delay: 2, duration: 0.7 }}
            >
              <Heart size={17} fill="currentColor" />
              <span>Open My Little Universe</span>
              <ArrowRight size={17} />
            </motion.button>

            <motion.div
              className="bottom-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
            >
              <Stars size={14} />
              <span>MADE WITH A WHOLE LOT OF HEART</span>
              <Stars size={14} />
            </motion.div>
          </motion.section>
        )}

        {/* FIRST LETTER SCREEN */}
        {screen === 'letter' && (
          <motion.section
            key="letter"
            className="letter-screen"
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {!letterOpened ? (
                <motion.div
                  key="sealed-envelope"
                  className="envelope-scene"
                  initial={{ opacity: 0, y: 25, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, y: -18 }}
                  transition={{ duration: 0.55 }}
                >
                  <button
                    type="button"
                    className="envelope-button"
                    onClick={() => setEnvelopeOpening(true)}
                    disabled={envelopeOpening}
                    aria-label="Open the letter"
                  >
                    <span className="envelope-back" />

                    <motion.span
                      className="envelope-paper"
                      initial={false}
                      style={{ zIndex: envelopeOpening ? 5 : 2 }}
                      animate={{ y: envelopeOpening ? -88 : 0 }}
                      transition={{ duration: 0.85, ease: 'easeInOut' }}
                    >
                      <Heart size={27} fill="currentColor" />
                      <span>A little note for you</span>
                    </motion.span>

                    <motion.span
                      className="envelope-flap"
                      initial={false}
                      animate={{ rotateX: envelopeOpening ? -180 : 0 }}
                      style={{ transformOrigin: 'top center' }}
                      onAnimationComplete={() => {
                        if (envelopeOpening) setLetterOpened(true)
                      }}
                      transition={{ duration: 0.85, ease: 'easeInOut' }}
                    />

                    <span className="envelope-front">
                      <Heart size={38} fill="currentColor" />
                    </span>
                  </button>

                  <motion.p
                    className="envelope-hint"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  >
                    A little message, sealed with love
                  </motion.p>

                  <p className="envelope-tap">TAP TO OPEN ♡</p>
                </motion.div>
              ) : (
                <motion.div
                  key="opened-letter"
                  className="letter-card"
                  initial={{ opacity: 0, y: 35, scale: 0.96, rotateX: 8 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                >
                  <motion.div
                    className="letter-character"
                    initial={{ opacity: 0, y: 35, scale: 0.9 }}
                    animate={{ opacity: 1, y: [0, -7, 0], scale: 1 }}
                    transition={{
                      opacity: { delay: 0.3, duration: 0.8 },
                      y: {
                        delay: 1.1,
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      scale: { delay: 0.3, duration: 0.8 },
                    }}
                  >
                    <img
                      src={letterGirl}
                      alt="Illustrated girl holding a romantic letter"
                      loading="lazy"
                    />

                    <div className="character-sparkle sparkle-left">
                      <Sparkles size={19} />
                    </div>

                    <div className="character-sparkle sparkle-right">
                      <Heart size={17} fill="currentColor" />
                    </div>
                  </motion.div>

                  <div className="letter-flower">
                    <Flower2 size={30} strokeWidth={1.2} />
                  </div>

                  <p className="letter-eyebrow">A MESSAGE FROM MY HEART</p>

                  <h2>
                    Before anything
                    <br />
                    <span>else...</span>
                  </h2>

                  <div className="letter-divider">
                    <Heart size={15} fill="currentColor" />
                  </div>

                  <p className="letter-message">
                    I made this little space because some feelings deserve
                    more than just a message. I want you to know that you
                    matter, your feelings matter, and I am willing to listen.
                  </p>

                  <p className="letter-signature">
                    With all my heart <Heart size={14} fill="currentColor" />
                  </p>

                  <button
                    className="letter-continue"
                    onClick={() => setScreen('memories')}
                  >
                    Explore our little memories
                    <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <button className="back-button" onClick={() => setScreen('welcome')}>
              <Heart size={15} />
              Back to the beginning
            </button>
          </motion.section>
        )}

        {/* MEMORIES SCREEN */}
        {screen === 'memories' && (
          <motion.section
            key="memories"
            className="memories-screen"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25, filter: 'blur(6px)' }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="memories-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="memories-kicker">
                <Sparkles size={14} /> A COLLECTION OF LITTLE MOMENTS
              </span>

              <h2>
                Pieces of
                <br />
                <span>our story.</span>
              </h2>

              <p>
                Every picture has a feeling.
                <br />
                Every moment has a place in this little universe.
              </p>
            </motion.div>

            <div className="memory-list">
              {memories.map((memory, index) => (
                <motion.article
                  key={memory.id}
                  className="memory-item"
                  initial={{
                    opacity: 0,
                    y: 45,
                    rotate: index % 2 === 0 ? -3 : 3,
                  }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{
                    delay: 0.25 + index * 0.22,
                    duration: 0.75,
                  }}
                  whileHover={{ y: -7, scale: 1.015 }}
                >
                  <div className={`memory-photo ${memory.className}`}>
                    <motion.img
                      src={memory.image}
                      alt={memory.alt}
                      loading="lazy"
                      initial={{ scale: 1.18, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 1.4,
                        delay: 0.2 + index * 0.2,
                        ease: 'easeOut',
                      }}
                      whileHover={{ scale: 1.07 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />

                    <div className="photo-glow" />
                    <span className="photo-label">{memory.label}</span>

                    <div className="photo-corner">
                      <Sparkles size={17} />
                    </div>
                  </div>

                  <div className="memory-caption">
                    <div>
                      <h3>{memory.title}</h3>
                      <p>{memory.subtitle}</p>
                    </div>

                    <Heart size={19} fill="currentColor" />
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              className="memory-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <ImageIcon size={17} />
              <span>REAL PHOTOS. REAL MEMORIES. JUST US.</span>
            </motion.div>

            <motion.button
              className="enter-button"
              onClick={() => {
                setResponse(null)
                setScreen('talk')
              }}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <Heart size={17} fill="currentColor" />
              <span>A little question for you</span>
              <ArrowRight size={17} />
            </motion.button>

            <button className="back-button" onClick={() => setScreen('letter')}>
              <Heart size={15} />
              Back to the message
            </button>
          </motion.section>
        )}

        {/* CAN WE TALK SCREEN */}
        {screen === 'talk' && (
          <motion.section
            key="talk"
            className="talk-screen"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25, filter: 'blur(6px)' }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="talk-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <motion.div
                className="talk-icon"
                animate={{ y: [0, -7, 0], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MessageCircle size={38} strokeWidth={1.2} />
                <Heart className="talk-heart" size={17} fill="currentColor" />
              </motion.div>

              <p className="talk-kicker">A LITTLE QUESTION</p>

              <h2>
                Can we have
                <br />
                <span>a little talk?</span>
              </h2>

              <div className="letter-divider">
                <Heart size={15} fill="currentColor" />
              </div>

              <p className="talk-description">
                I don't expect everything to become perfect in a moment.
                I just hope we can understand each other, one step at a time.
              </p>

              <p className="talk-prompt">
                What feels right for you?
              </p>

              <div className="talk-options">
                <motion.button
                  className="talk-option talk-option-primary"
                  onClick={() => {
                    setResponse('talk')
                    setScreen('response')
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <MessageCircle size={19} />
                  <span>
                    <strong>Let's Talk</strong>
                    <small>I want us to understand each other.</small>
                  </span>
                  <ArrowRight size={17} />
                </motion.button>

                <motion.button
                  className="talk-option talk-option-secondary"
                  onClick={() => {
                    setResponse('time')
                    setScreen('response')
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Clock size={19} />
                  <span>
                    <strong>I Need Some Time</strong>
                    <small>And that's completely okay.</small>
                  </span>
                  <ArrowRight size={17} />
                </motion.button>
              </div>

              <p className="talk-signature">
                Whatever you choose, your feelings matter.
              </p>
            </motion.div>

            <button
              className="back-button"
              onClick={() => setScreen('memories')}
            >
              <Heart size={15} />
              Back to our memories
            </button>
          </motion.section>
        )}

        {/* BILINGUAL RESPONSE SCREENS */}
        {screen === 'response' && (
          <motion.section
            key="response"
            className="talk-screen detail-screen"
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -25, filter: 'blur(6px)' }}
            transition={{ duration: 0.7 }}
          >
            <motion.article
              className="response-page"
              initial={{ opacity: 0, rotateX: 8, y: 25 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="detail-orb">
                {response === 'talk' ? (
                  <Heart size={34} fill="currentColor" />
                ) : (
                  <Feather size={34} />
                )}
              </div>

              <p className="talk-kicker">A FEW WORDS I WANT YOU TO KNOW</p>

              {response === 'talk' ? (
                <>
                  <h2>
                    Let's understand <span>each other.</span>
                  </h2>

                  <p>
                    There are things I want to talk to you about too. I am
                    also hurt and upset by how things have turned out, and
                    I have feelings that I want to express. I hope you can
                    listen to my side, just as I genuinely want to listen
                    to yours.
                  </p>

                  <p className="roman-copy">
                    Main bhi tumse kuch baatein karna chahta hoon. Jo kuch
                    hamare darmiyan hua hai, us se main bhi hurt aur upset
                    hoon. Mere dil mein bhi kuch feelings aur baatein hain
                    jo main tumhare saath share karna chahta hoon. Jis tarah
                    main tumhari baat sunna chahta hoon, umeed karta hoon
                    tum bhi meri baat samajhne ki koshish karogi.
                  </p>

                  <p>
                    I don't want this to become an argument about who is
                    right or wrong. I want us to talk calmly, understand
                    what each of us felt, and clear the misunderstandings
                    between us.
                  </p>

                  <p className="roman-copy">
                    Main nahi chahta ke hamari baat is behas mein badal jaye
                    ke kaun sahi hai aur kaun ghalat. Main chahta hoon ke
                    hum sukoon se baat karein, ek doosre ke feelings samjhein
                    aur hamare darmiyan jo misunderstandings hain unhein
                    clear karein.
                  </p>

                  <p>
                    If something I did hurt you, I want to understand it.
                    And I also hope you will try to understand what was
                    going on in my heart. We both deserve to be heard,
                    not blamed.
                  </p>

                  <p className="roman-copy">
                    Agar meri kisi baat ya harkat se tumhein takleef hui
                    hai, toh main usay samajhna chahta hoon. Saath hi meri
                    bhi ye umeed hai ke tum samajhne ki koshish karogi ke
                    mere dil mein kya chal raha tha. Hum dono is baat ke
                    haqdar hain ke hamari baat suni jaye, na ke ek doosre
                    par ilzaam lagaya jaye.
                  </p>

                  <p>
                    I don't want silence, ego, or things left unsaid to
                    create more distance between us. I want us to solve
                    this together, with honesty, patience, and care. Your
                    feelings matter to me, and so do the feelings I have
                    been trying to explain.
                  </p>

                  <p className="roman-copy">
                    Main nahi chahta ke khamoshi, ego ya dil mein dabi hui
                    baatein hamare darmiyan mazeed doori paida karein.
                    Main chahta hoon ke hum sachai, sabr aur care ke saath
                    mil kar is maslay ko solve karein. Tumhare feelings
                    mere liye important hain, aur meri feelings bhi utni
                    hi ahmiyat rakhti hain.
                  </p>

                  <p className="response-signoff">
                    I am not asking for a perfect conversation. I am
                    asking for an honest one. ❤️
                  </p>

                  <p className="roman-copy roman-signoff">
                    Main kisi perfect conversation ki umeed nahi kar raha.
                    Bas chahta hoon ke hum ek doosre se sachai aur dil se
                    baat karein. ❤️
                  </p>
                </>
              ) : (
                <>
                  <h2>
                    Take your <span>time.</span>
                  </h2>

                  <p>
                    I understand that you may need some time and space,
                    and I respect that. I don't want you to feel pressured
                    to reply, decide, or talk before you are ready.
                  </p>

                  <p className="roman-copy">
                    Main samajhta hoon ke shayad tumhein kuch waqt aur
                    space chahiye, aur main tumhari is baat ki izzat karta
                    hoon. Main nahi chahta ke tum par reply dene, faisla
                    karne ya baat karne ka pressure ho jab tak tum khud
                    ready na ho.
                  </p>

                  <p>
                    Please take the time you need to feel calm and
                    comfortable. Your peace and feelings matter to me,
                    even when things are difficult between us.
                  </p>

                  <p className="roman-copy">
                    Jitna waqt tumhein sukoon mehsoos karne ke liye chahiye,
                    utna waqt lo. Tumhara sukoon aur tumhare feelings mere
                    liye important hain, chahe hamare darmiyan halaat
                    mushkil hi kyun na hon.
                  </p>

                  <p>
                    Whenever you feel ready, I will be here to listen—with
                    patience, an open heart, and no pressure. I hope we
                    can talk when it feels right for both of us.
                  </p>

                  <p className="roman-copy">
                    Jab bhi tum baat karne ke liye ready hogi, main sabr
                    aur khule dil ke saath tumhari baat sunne ke liye
                    yahin hoon. Umeed hai hum tab baat karenge jab hum
                    dono ko sahi lagega.
                  </p>

                  <p className="response-signoff">
                    Until then, please take care of yourself. ❤️
                  </p>

                  <p className="roman-copy roman-signoff">
                    Tab tak apna khayal rakhna. ❤️
                  </p>
                </>
              )}

              <button
                className="enter-button detail-next"
                onClick={() => {
                  setSorryOpened(false)
                  setScreen('sorry')
                }}
              >
                <Heart size={17} fill="currentColor" />
                <span>One last thing...</span>
                <ArrowRight size={17} />
              </button>
            </motion.article>

            <button
              className="back-button"
              onClick={() => setScreen('talk')}
            >
              <Heart size={15} />
              Back to the question
            </button>
          </motion.section>
        )}

        {/* FINAL SORRY SCREEN */}
        {screen === 'sorry' && (
          <motion.section
            key="sorry"
            className="letter-screen sorry-screen"
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(7px)' }}
            transition={{ duration: 0.8 }}
          >
            <div className="sorry-heading">
              <Sparkles size={18} />
              <p className="letter-eyebrow">A FINAL NOTE FROM MY HEART</p>
              <h2>
                I'm truly <span>sorry.</span>
              </h2>
              <p>
                Some words are easier to write when they come straight
                from the heart.
              </p>
            </div>

            {!sorryOpened ? (
              <div className="envelope-scene sorry-envelope-scene">
                <button
                  className="envelope-button sorry-envelope"
                  type="button"
                  onClick={() => setSorryOpened(true)}
                  aria-label="Open final sorry letter"
                >
                  <span className="envelope-back" />

                  <motion.span
                    className="envelope-paper"
                    initial={false}
                    animate={{ y: sorryOpened ? -95 : 0 }}
                    transition={{ duration: 1 }}
                  >
                    <Heart size={28} fill="currentColor" />
                    <span>A heartfelt apology</span>
                  </motion.span>

                  <motion.span
                    className="envelope-flap"
                    initial={false}
                    animate={{ rotateX: sorryOpened ? -180 : 0 }}
                    style={{ transformOrigin: 'top center' }}
                    transition={{ duration: 0.8 }}
                  />

                  <span className="envelope-front">
                    <Heart size={38} fill="currentColor" />
                  </span>
                </button>

                <p className="envelope-hint">
                  There's one more thing I want you to know...
                </p>
                <p className="envelope-tap">TAP TO OPEN ♡</p>
              </div>
            ) : (
              <motion.article
                className="sorry-letter-card"
                initial={{ opacity: 0, y: 35, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Flower2 size={31} />

                <h3>From the bottom of my heart</h3>

                <p>
                  I'm sorry for the moments when my words or actions hurt
                  you, and for the misunderstandings that brought us here.
                  I know an apology cannot instantly fix everything, but
                  I want you to know that I never wanted us to feel this
                  distant.
                </p>

                <p>
                  I care about you and about what we share. I am willing
                  to listen, understand, accept my part, and work on the
                  things that need to change. I don't expect you to forget
                  how you felt or pretend everything is okay.
                </p>

                <p>
                  I just hope that, with time and honesty, we can find a
                  way to understand each other again. You matter to me.
                  I'm genuinely sorry. ❤️
                </p>

                <span>With sincerity, always.</span>
              </motion.article>
            )}

            <button
              className="back-button"
              onClick={() => setScreen('response')}
            >
              <Heart size={15} />
              Back
            </button>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
