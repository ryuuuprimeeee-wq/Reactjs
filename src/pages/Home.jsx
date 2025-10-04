import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import { homeSection } from '../data/HomeSection'
import { contactSection } from '../data/ContactSection'
import { tutorsSection, tutorsList } from '../data/TutorsSection'
import { partnersSection, partnersList } from '../data/PartnersSection'

import Tutors from '../components/Tutors'
import Partners from '../components/Partners'
import Contact from '../components/Contact'

import parse from 'html-react-parser'
import '../styles/Home.css'
import '../styles/Partners.css'
import '../styles/Course.css'
import '../styles/Contact.css'
import '../index.css'

function Home() {
  return (
    <>
      <Navbar />

      {/* Home Section */}
      <div className='wrapper'>
      <section id="home">
        <img src={homeSection.image}/>
        <div className='kolom'>
            {parse (homeSection.content)}
        </div>
      </section>
      </div>

      {/* Course Section */}
         <section id="courses">
            <div class="kolom">
                <p class="deskripsi">You Will Need This</p>
                <h2>Online Courses</h2>
                <p>Mau belajar skill baru tanpa ribet? Dengan kursus online, kamu bisa belajar kapan saja dan di mana saja. Materi selalu update, praktis, dan mudah dipahami!💻✨<br/> <br/>
                Didukung mentor berpengalaman dan latihan nyata, setiap langkah belajar jadi lebih seru. Saatnya upgrade diri dan raih peluang lebih besar di dunia digital!🚀🔥</p>
                <p><a href="" class="tbl-biru">Pelajari Lebih Lanjut</a></p>
            </div>
            <img src="https://img.freepik.com/free-vector/online-learning-isometric-concept_1284-17947.jpg?size=626&ext=jpg&ga=GA1.2.1769275626.1605867161"/>
        </section>



      {/* Tutors Section */}
      <section id="tutors">
        <div className="tengah">
          <div className="kolom">
            {parse(tutorsSection.content)}
          </div>
          <Tutors tutorsList={tutorsList} />
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners">
        <div className="tengah">
          <div className="kolom">
            {parse(partnersSection.content)}
          </div>
          <Partners partnersList={partnersList} />
        </div>
      </section>

      <Contact contactSection={contactSection}/>
      <Footer />
      
    </>
  )
}

export default Home
