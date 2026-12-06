export interface Publication {
	title: string;
	authors: string;
	venue: string;
	year: number;
	arxiv?: string;
	official?: string;
	proceedingsPending?: boolean;
	hal?: string;
	doi?: string;
}

export const publications: Publication[] = [
	{
		title: 'The Hub Learning',
		authors:
			'M. A. Legheraba, S. Galkiewicz, M. Potop-Butucaru, S. Tixeuil, B. Baynat, S. Fdida',
		venue:
			'IEEE Transactions on Networking — Special Issue on AI and Networking, vol. 34, pp. 7820–7835 — 2026',
		year: 2026,
		doi: '10.1109/TON.2026.3741719',
		official: 'https://ieeexplore.ieee.org/document/11727098/',
	},
	{
		title: 'FLAIR: Distributed Federated Learning with Dynamic Clustering',
		authors: 'I. Boutebicha, B. Zaghdoudi, M. A. Legheraba, M. Potop-Butucaru',
		venue: 'NETYS 2026 — International Conference on Networked Systems, LNCS 16856, Agadir',
		year: 2026,
		doi: '10.48550/arXiv.2607.06025',
		arxiv: 'https://arxiv.org/abs/2607.06025',
		hal: 'https://hal.science/hal-05289096',
		proceedingsPending: true,
	},
	{
		title: 'LIFT: Byzantine Resilient Hub-Sampling',
		authors: 'M. A. Legheraba, N. Rachdi, M. Potop-Butucaru, S. Tixeuil',
		venue: 'CANDAR 2025, pp. 1–9 — IEEE',
		year: 2025,
		doi: '10.1109/CANDAR68384.2025.00009',
		arxiv: 'https://arxiv.org/abs/2601.20368',
		official: 'https://ieeexplore.ieee.org/document/11318615',
		hal: 'https://hal.science/hal-05480061',
	},
	{
		title: 'HEAL: Resilient and Self-* Hub-based Learning',
		authors: 'M. A. Legheraba, S. Galkiewicz, M. Potop-Butucaru, S. Tixeuil',
		venue:
			'AINA 2025 — Lecture Notes on Data Engineering and Communications Technologies, vol. 246, pp. 200–211 — Springer',
		year: 2025,
		doi: '10.1007/978-3-031-87766-7_18',
		arxiv: 'https://arxiv.org/abs/2605.27475',
		official: 'https://link.springer.com/chapter/10.1007/978-3-031-87766-7_18',
		hal: 'https://hal.science/hal-05107181',
	},
	{
		title: "Les étoiles montantes de l'apprentissage distribué",
		authors: 'M. A. Legheraba, S. Galkiewicz, M. Potop-Butucaru, S. Tixeuil',
		venue:
			'ALGOTEL 2025 — 27es Rencontres Francophones sur les Aspects Algorithmiques des Télécommunications',
		year: 2025,
		official: 'https://hal.science/hal-05029894',
	},
	{
		title: 'Des nœuds anonymes hissés au rang de stars',
		authors: 'M. A. Legheraba, M. Potop-Butucaru, S. Tixeuil, S. Fdida',
		venue:
			'ALGOTEL 2025 — 27es Rencontres Francophones sur les Aspects Algorithmiques des Télécommunications',
		year: 2025,
		official: 'https://hal.science/hal-05029890',
	},
	{
		title: 'Emergent Peer-to-Peer Multi-Hub Topology',
		authors: 'M. A. Legheraba, M. Potop-Butucaru, S. Tixeuil, S. Fdida',
		venue: 'NCA 2024, pp. 219–226 — IEEE',
		year: 2024,
		doi: '10.1109/NCA61908.2024.00041',
		arxiv: 'https://arxiv.org/abs/2406.07946v4',
		official: 'https://ieeexplore.ieee.org/document/10945298',
		hal: 'https://hal.science/hal-04582174',
	},
	{
		title: 'Brief Announcement: A Self-* and Persistent Hub Sampling Service',
		authors: 'M. A. Legheraba, M. Potop-Butucaru, S. Tixeuil',
		venue: 'SSS 2024 — LNCS 14931, pp. 461–465 — Springer',
		year: 2024,
		doi: '10.1007/978-3-031-74498-3_33',
		arxiv: 'https://arxiv.org/abs/2406.07946',
		official: 'https://link.springer.com/chapter/10.1007/978-3-031-74498-3_33',
		hal: 'https://hal.science/hal-04883300',
	},
];

export interface Thesis {
	title: string;
	theses: string;
	hal: string;
	doi: string;
}

export const thesis: Thesis = {
	title: 'Peer-to-peer protocols for efficient and resilient decentralised learning',
	theses: 'https://theses.fr/2026SORUS189',
	hal: 'https://theses.hal.science/tel-05844162/document',
	doi: '10.70675/fc4e6e5bz2cb0z421dzab91za5f50b262476',
};
