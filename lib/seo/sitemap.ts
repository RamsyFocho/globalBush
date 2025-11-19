import type { MetadataRoute } from 'next'

type ActivitiesClient = {
  search: (filters: any) => Promise<{ activities?: any[] }>
}

export async function activitiesSitemap(
  clientApi: ActivitiesClient,
  siteUrl: string
): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await clientApi.search({})
    const activities = response?.activities || []

    const mainPage: MetadataRoute.Sitemap = [
      {
        url: `${siteUrl}/packages/activity`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
    ]

    const activityEntries: MetadataRoute.Sitemap = activities.map((activity: any) => ({
      url: `${siteUrl}/packages/activity/details?activity_code=${activity.code}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    return [...mainPage, ...activityEntries]
  } catch (e) {
    return [
      {
        url: `${siteUrl}/packages/activity`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
    ]
  }
}
