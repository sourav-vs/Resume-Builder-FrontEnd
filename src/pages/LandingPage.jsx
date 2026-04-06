import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      <section style={{ height: '550px', backgroundImage: "url('https://img.freepik.com/free-photo/group-young-professionals-working-together_23-2148499805.jpg')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} className='d-flex align-items-center justify-content-center'>
        <div style={{ backgroundColor: "rgb(255,255,255,0.8)" }} className='border box-shadow p-5 rounded text-center'>
          <h2>Designed to get hired</h2>
          <h4>Your skills,your story, <br />your next job-all in one</h4>
          <Link to={'/resume'}><button className='btn btn-dark mt-3'>Make Your Resume</button></Link>

        </div>
      </section>

      {/* tool */}
      <section>
        <h1 className='text-center mt-5' style={{ fontFamily: 'Dancing Script' }}>Tools</h1>
        <div className='row m-3 align-items-center'>
          <div className='col-md-6 ps-5'>
            <h3>Resume</h3>
            <p>Create unlimited resumes and  easily edit them afterwards.</p>
            <h3>Cover Letters</h3>
            <p>Easily write professional cover letters.</p>
            <h3>Jobs</h3>
            <p>Automatically recieve new and relevant job posting.</p>
            <h3>Applications</h3>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className='col-md-6 p-5'>
            <img src="https://img.freepik.com/premium-vector/resumes-cv-application-resume-filling-concept_349999-259.jpg" alt="" />
          </div>
        </div>
      </section>

      <section style={{ height: '450px', backgroundImage: 'url(https://cdn.create.vista.com/api/media/small/223953990/stock-photo-focused-multiethnic-group-colworkers-having-meeting-discussing-together-new-project)', backgroundSize: 'contain', backgroundAttachment: "fixed" }}>
      </section>

      <section>
        <h1 className='text-center mt-5' style={{ fontFamily: 'Dancing Script' }}>Testimony</h1>
        <div className='row m-3 align-items-center'>
          <div className='col-md-6 ps-5'>
            <h2>Trusted by professionals worldwide.</h2>
            <p style={{fontSize:"20px"}}>At LiveCareer, we don't just help you create résumés we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>

            <p style={{fontSize:"20px"}}>  In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>

              <p style={{fontSize:"20px"}}>Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.</p>

          </div>
          <div className='col-md-6 p-5'>
           <div className='row'>
            <div className='col-3'>
              <img src="https://img.freepik.com/free-photo/portrait-young-indian-top-manager-t-shirt-tie-crossed-arms-smiling-white-isolated-wall_496169-1513.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-RdHdRO622a2D1zMUQO6QBbFNJ5RH1O6dQ&s" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://img.freepik.com/premium-photo/happy-smile-portrait-indian-woman-desk-management-planning-business-research-confidence-positive-face-employee-office-professional-startup-company-india_590464-153469.jpg" alt="" className='w-100'/>
            </div>
            <div className='col-3'>
              <img src="https://in-files.apjonlinecdn.com/landingpages/content-pages/corporate-employee-store-powergrid/images/w100_powergrid_corp1_mobile.jpg" alt="" className='w-100'/>
            </div>


              <div className='col-3'>
              <img src="https://www.shutterstock.com/image-photo/happy-businessman-using-laptop-while-260nw-2599804779.jpg" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://img.freepik.com/free-photo/happy-black-businesswoman-with-protective-face-mask-working-office_637285-8772.jpg?semt=ais_user_personalization&w=740&q=80" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://britannia.pl/wp-content/uploads/2024/04/business-english-2.png" alt="" className='w-100'/>
            </div>
            <div className='col-3'>
              <img src="https://res.cloudinary.com/zenbusiness/q_auto,w_4000,h_2670/v1/shared-assets/stk/how-to-find-small-business-employees.jpg" alt="" className='w-100'/>
            </div>


              <div className='col-3'>
              <img src="https://t4.ftcdn.net/jpg/05/44/05/63/360_F_544056384_ZA3AXZHUt8JjFagVQdURJpfPIh9OVTRA.jpg" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://st3.depositphotos.com/11585370/19184/i/1600/depositphotos_191841416-stock-photo-yong-business-man-or-corporate.jpg" alt="" className='w-100' />
            </div>
            <div className='col-3'>
              <img src="https://img.freepik.com/free-photo/business-finance-employment-female-successful-entrepreneurs-concept-friendly-smiling-office-manager-greeting-new-coworker-businesswoman-welcome-clients-with-hand-wave-hold-laptop_1258-59122.jpg" alt="" className='w-100'/>
            </div>
            <div className='col-3'>
              <img src="https://thumbs.dreamstime.com/b/happy-professional-african-business-man-looking-camera-work-portrait-smiling-male-company-employee-entrepreneur-office-384281892.jpg" alt="" className='w-100'/>
            </div>
           </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage