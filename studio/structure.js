// The Studio sidebar. pageText documents have fixed ids, one per page of the site.
export const PAGES = [
  { id: 'home', title: 'Homepage' },
  { id: 'experience', title: 'Experience' },
  { id: 'resume', title: 'Resume' },
  { id: 'poems', title: 'Poems' },
]

export const SINGLETON_TYPES = ['profile', 'aboutPage', 'pageText']

export const structure = (S) => {
  const single = (type, id, title) => S.listItem()
    .id(id)
    .title(title)
    .child(S.document().schemaType(type).documentId(id).title(title))

  const ordered = (type, title) => S.listItem()
    .id(type)
    .title(title)
    .schemaType(type)
    .child(S.documentTypeList(type).title(title).defaultOrdering([{ field: 'order', direction: 'asc' }]))

  const captions = (side, title) => S.listItem()
    .id(`captions-${side}`)
    .title(title)
    .child(
      S.documentList()
        .title(title)
        .schemaType('homepageCaption')
        .filter('_type == "homepageCaption" && side == $side')
        .params({ side })
        .apiVersion('2025-02-19')
        .defaultOrdering([{ field: 'order', direction: 'asc' }]),
    )

  return S.list()
    .title('Content')
    .items([
      single('profile', 'profile', 'Profile'),
      S.divider(),
      captions('work', 'Homepage: work side'),
      captions('fun', 'Homepage: fun side'),
      S.divider(),
      single('aboutPage', 'aboutPage', 'About page'),
      ordered('favorite', 'About: Favorites'),
      ordered('interviewQuestion', 'About: Rapid Fire'),
      S.divider(),
      ordered('experienceChapter', 'Experience'),
      ordered('mediaItem', 'Media'),
      ordered('poem', 'Poems'),
      S.divider(),
      S.listItem()
        .id('pages')
        .title('Page headings and SEO')
        .child(
          S.list()
            .title('Page headings and SEO')
            .items(PAGES.map((page) => single('pageText', `page-${page.id}`, page.title))),
        ),
    ])
}
