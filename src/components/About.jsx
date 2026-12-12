// import notebook from '../assets/notebook.png'
// import stamp from '../assets/stamp.png'
// import photo from '../assets/photo.png'
// import flowers from '../assets/flowers.png'
// import camera from '../assets/camera.png'

const skills = [
  { id: 1, name: 'HTML & CSS' },
  { id: 2, name: 'Tailwind CSS' },
  { id: 3, name: 'JavaScript' },
  { id: 4, name: 'React' },
  { id: 5, name: 'Git & GitHub' },
]

const experience = [
  { id: 1, title: 'USERDES', detail: 'Learned usability, color, typography and spacing.' },
  { id: 2, title: 'WEBPROG', detail: 'Learned to build responsive, accessible sites with React.' },
]

export default function About() {
  return (
    <section id="about" className="relative pb-16">
      {/* notebook picture as the background, the text sits on top */}
      <div
        style={{ backgroundImage: `url(${notebook})`, backgroundSize: '100% 100%' }}
        className="px-10 py-14 text-black sm:px-16 sm:py-20"
      >
        <div className="grid gap-8 sm:grid-cols-2">
          {/* left page */}
          <div>
            <h2 className="text-xl font-bold">Alliana Perono</h2>
            <p className="mt-2">I enjoy discovering new things that challenge my creativity.</p>

            <h3 className="mt-4 text-2xl font-bold">Skills</h3>
            <ul className="list-disc pl-5">
              {skills.map((skill) => (
                <li key={skill.id}>{skill.name}</li>
              ))}
            </ul>

            <h3 className="mt-4 text-2xl font-bold">Where I learned</h3>
            <ul>
              {experience.map((item) => (
                <li key={item.id} className="mt-2">
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </div>

          {/* right page: photo inside the stamp frame */}
          <div
            style={{ backgroundImage: `url(${stamp})`, backgroundSize: '100% 100%' }}
            className="mx-auto h-fit w-48 p-6"
          >
            <img src={photo} alt="Yanna" />
          </div>
        </div>
      </div>

      <img src={flowers} alt="" className="absolute -left-4 top-0 w-20 sm:w-32" />
      <img src={camera} alt="" className="absolute -bottom-2 -left-4 w-24 sm:w-40" />
      <h2 className="sticker absolute bottom-0 right-2 -rotate-6 text-right text-4xl text-bubblegum sm:text-6xl">
        about<br />me
      </h2>
    </section>
  )
}