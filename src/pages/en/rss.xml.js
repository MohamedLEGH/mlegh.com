import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_TITLE } from '../../consts';
import { ui } from '../../i18n';

export async function GET(context) {
	const posts = (await getCollection('blog')).filter((post) => !post.data.draft);
	return rss({
		title: SITE_TITLE,
		description: ui.en['blog.description'],
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishDate,
			link: `/en/blog/${post.id}/`,
		})),
	});
}
