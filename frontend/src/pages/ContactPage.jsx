import Contact from '../components/Contact'
import PageHeader from '../components/PageHeader'
import useSiteContent from '../hooks/useSiteContent'

function ContactPage() {
  const { content } = useSiteContent()

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start A Strategic Conversation"
        description="Share your project brief and we will respond with a structured next-step process aligned to your objectives."
      />
      <Contact profile={content.profile} />
    </>
  )
}

export default ContactPage
