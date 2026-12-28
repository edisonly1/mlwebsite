require 'jekyll'

# posts show (and list in the feed and sitemap) an update date only when their
# front matter has one, e.g. "last_modified_at: 2027-01-20". without this, any
# change to the file, such as a style fix, would count as an update.
Jekyll::Hooks.register :documents, :post_init, priority: :low do |doc|
  doc.data.delete('last_modified_at') if doc.collection.label == 'posts'
end

# full names of post authors for the feed, taken from _members
Jekyll::Hooks.register :site, :post_read do |site|
  site.data['authors'] ||= site.collections['members'].docs.to_h do |member|
    [member.basename_without_ext, { 'name' => member.data['name'] }]
  end
end
