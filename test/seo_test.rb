# Run after a production build: SITE_DIR=_site bundle exec ruby test/seo_test.rb
require 'json'
require 'minitest/autorun'
require 'nokogiri'
require 'yaml'

class SeoTest < Minitest::Test
  SITE = ENV.fetch('SITE_DIR', '_site')
  CONFIG = YAML.safe_load_file('_config.yml')
  ROOT = "#{CONFIG.fetch('url')}#{CONFIG.fetch('baseurl')}/"
  PAGES = { '' => 'ProfilePage', 'publications/' => 'CollectionPage',
            'cv/' => 'WebPage', 'repositories/' => 'CollectionPage' }.freeze

  def page(path)
    Nokogiri::HTML(File.read(File.join(SITE, path, 'index.html')))
  end

  def test_canonical_pages_and_identity
    sitemap = Nokogiri::XML(File.read(File.join(SITE, 'sitemap.xml'))) { |xml| xml.strict }
    urls = sitemap.remove_namespaces!.xpath('//loc').map(&:text)
    titles = []
    PAGES.each do |path, type|
      url = ROOT + path
      doc = page(path)
      assert_includes urls, url
      assert_equal [url], doc.css('link[rel="canonical"]').map { |link| link['href'] }
      assert_equal url, doc.at_css('meta[property="og:url"]')['content']
      refute_includes doc.at_css('meta[name="robots"]')['content'], 'noindex'
      assert_equal 1, doc.css('h1').size
      title = doc.at_css('title').text.strip
      assert_includes title, CONFIG.fetch('title')
      titles << title
      graph = JSON.parse(doc.at_css('script[type="application/ld+json"]').text).fetch('@graph')
      person = graph.find { |node| node['@type'] == 'Person' }
      assert_equal ROOT + '#person', person.fetch('@id')
      assert_includes person.fetch('sameAs'), 'https://orcid.org/0000-0002-5141-8672'
      entity = graph.find { |node| node['@type'] == type }
      assert_equal url, entity.fetch('url')
      assert_equal title, entity.fetch('name')
      assert_equal person['@id'], entity.dig('mainEntity', '@id') if path.empty?
    end
    assert_equal titles.uniq, titles
  end

  def test_research_links_and_static_authors
    works = page('publications/')
    links = page('').css('.research-paper')
    refute_empty links
    links.each do |link|
      path, key = link['href'].split('#')
      assert_equal CONFIG.fetch('baseurl') + '/publications/', path
      assert works.at_css("[data-status][id='#{key}']"), "Missing work #{key}"
    end
    articles = works.css('[itemtype="https://schema.org/ScholarlyArticle"]')
    refute_empty articles
    articles.each do |article|
      refute_equal 'presentation', article['data-status']
      assert article.at_css("[itemprop='author'][itemid='#{ROOT}#person']"), article['id']
    end
  end
end
