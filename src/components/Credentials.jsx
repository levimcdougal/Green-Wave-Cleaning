import './Credentials.css'

const credentials = [
  'Commercial General Liability Insured',
  'Form W-9 and Certificate of Insurance (COI) Ready for Immediate Vendor Onboarding',
  'Eco-Friendly and Hospital-Grade Disinfectant Options',
  'Locally Owned and Operated in Delaware, Ohio',
]

export default function Credentials() {
  return (
    <ul className="credentials" aria-label="GreenWave credentials">
      {credentials.map(text => (
        <li key={text}><span aria-hidden="true">✓</span>{text}</li>
      ))}
    </ul>
  )
}
