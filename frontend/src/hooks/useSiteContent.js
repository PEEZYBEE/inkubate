import { useEffect, useState } from 'react'

import { fallbackContent } from '../data/fallbackContent'
import { getSiteContent } from '../services/api'

function useSiteContent() {
  const [content, setContent] = useState(fallbackContent)
  const [error, setError] = useState('')

  function mergeContent(result) {
    return {
      ...fallbackContent,
      ...result,
      profile: {
        ...fallbackContent.profile,
        ...result.profile,
        contact: {
          ...fallbackContent.profile.contact,
          ...result.profile?.contact,
        },
      },
    }
  }

  useEffect(() => {
    let mounted = true

    async function loadContent() {
      try {
        const result = await getSiteContent()
        if (mounted) {
          setContent(mergeContent(result))
        }
      } catch {
        if (mounted) {
          setError('')
        }
      }
    }

    loadContent()
    return () => {
      mounted = false
    }
  }, [])

  return { content, error }
}

export default useSiteContent
