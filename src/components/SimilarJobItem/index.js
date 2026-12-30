/*
id: eachJob.id,
      title: eachJob.title,
      rating: eachJob.rating,
      location: eachJob.location,
      companyLogoUrl: eachJob.company_logo_url,
      employmentType: eachJob.employment_type,
      jobDescription: eachJob.job_description,
      packagePerAnnum: eachJob.package_per_annum,
 */

import {BsStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

import {Link} from 'react-router-dom'
import './index.css'

const SimilarJobItem = props => {
  const {item} = props
  const {id, title, rating, location, companyLogoUrl} = item
  const {employmentType, jobDescription, packagePerAnnum} = item

  return (
    <Link to={`/jobs/${id}`} className="link-style-type">
      <div className="job-item-container">
        <div className="job-company-name-container">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="company-logo"
          />
          <div className="job-item-title-ratings-container">
            <h1 className="job-similar-item-title">{title}</h1>
            <div className="jobs-list-ratings-container">
              <BsStarFill className="star-icon" />
              <p className="job-similar-item-paragraph">{rating}</p>
            </div>
          </div>
        </div>

        <div className="jobitem-location-emptype-pkg-container">
          <div className="job-item-location-container">
            <MdLocationOn className="md-location-icon" />
            <p className="job-similar-item-paragraph">{location}</p>
          </div>
          <div className="job-item-emptype-container">
            <BsBriefcaseFill className="bs-briefcase-icon" />
            <p className="job-similar-item-paragraph">{employmentType}</p>
          </div>
          <p className="job-similar-item-pkg">{packagePerAnnum}</p>
        </div>
        <hr />
        <h1 className="job-similar-item-title">Description</h1>
        <p className="job-similar-item-paragraph">{jobDescription}</p>
      </div>
    </Link>
  )
}
export default SimilarJobItem
