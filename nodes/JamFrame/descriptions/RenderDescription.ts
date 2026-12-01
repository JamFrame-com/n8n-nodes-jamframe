import type { INodeProperties } from 'n8n-workflow';

import { extraModifications, parameterMapper, templateLocator } from './shared';

const show = { resource: ['render'], operation: ['render'] };

export const renderOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['render'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				description:
					'Get a render from the render log with fresh links to its files (files are kept as your Data retention setting says, 90 days by default)',
				action: 'Get a render',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'List the workspace’s renders, newest first, with fresh links to their files',
				action: 'Get many renders',
			},
			{
				name: 'Render Template',
				value: 'render',
				description:
					'Render a template to an image, a carousel, a PDF or a video (MP4, WebM or GIF). Costs 1 credit per image or PDF page, 1 per second of video.',
				action: 'Render a template',
			},
		],
		default: 'render',
	},
];

const renderLog: INodeProperties[] = [
	{
		displayName: 'Render ID',
		name: 'renderId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. clx8n0q1r0005abcd1234efgh',
		description:
			'The renderId of a render (Render Template and the Render Completed event give it)',
		displayOptions: { show: { resource: ['render'], operation: ['get'] } },
	},
	{
		displayName: 'Download Files',
		name: 'download',
		type: 'boolean',
		default: false,
		description: 'Whether to also download each file as binary data (data, data_1, …)',
		displayOptions: { show: { resource: ['render'], operation: ['get'] } },
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: { show: { resource: ['render'], operation: ['getAll'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		default: 50,
		typeOptions: { minValue: 1 },
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['render'], operation: ['getAll'], returnAll: [false] } },
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['render'], operation: ['getAll'] } },
		options: [
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				default: 'succeeded',
				options: [
					{ name: 'Failed', value: 'failed', description: 'Failed renders, with the reason' },
					{ name: 'Succeeded', value: 'succeeded' },
				],
			},
			{
				displayName: 'Template ID',
				name: 'designId',
				type: 'string',
				default: '',
				description: 'Only renders of this template',
			},
		],
	},
];

export const renderFields: INodeProperties[] = [
	...renderLog,
	templateLocator(
		{ show },
		'A template of your workspace, or one from the template library (charged to your workspace like your own). By ID also takes a library template’s slug, e.g. tool-quote-card-paper.',
	),
	parameterMapper({ show }),
	extraModifications({ show }),
	{
		displayName: 'Format',
		name: 'format',
		type: 'options',
		default: 'png',
		displayOptions: { show },
		options: [
			{
				name: 'Animated GIF',
				value: 'gif',
				description:
					'One looping animation without sound, each page a scene; runs as a render job. Up to 30 seconds, and the files are big.',
			},
			{ name: 'JPEG', value: 'jpeg', description: 'One image per page' },
			{
				name: 'MP4 Video',
				value: 'mp4',
				description: 'One video with sound, each page a scene; runs as a render job',
			},
			{ name: 'PDF', value: 'pdf', description: 'One file with every page' },
			{ name: 'PNG', value: 'png', description: 'One image per page' },
			{
				name: 'WebM Video',
				value: 'webm',
				description:
					'One video with sound in smaller files for the web, each page a scene; runs as a render job. Up to 120 seconds.',
			},
			{ name: 'WebP', value: 'webp', description: 'One image per page' },
		],
	},
	{
		displayName: 'Resize',
		name: 'resizeMode',
		type: 'options',
		default: 'none',
		displayOptions: { show },
		description: 'Smart Resize: lay every page out at another size',
		options: [
			{ name: 'Template Size', value: 'none', description: 'Render at the template’s own size' },
			{ name: 'One Size', value: 'size', description: 'Render every page at one other size' },
			{
				name: 'Several Sizes',
				value: 'sizes',
				description:
					'Render each size in one call (images and PDF only, not as a job); 1 credit per page per size',
			},
		],
	},
	{
		displayName: 'Size',
		name: 'size',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		displayOptions: { show: { ...show, resizeMode: ['size'] } },
		description: 'A size saved on the template, a size name, or WIDTHxHEIGHT',
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a size…',
				typeOptions: { searchListMethod: 'searchSizes', searchable: false },
			},
			{
				displayName: 'Custom',
				name: 'id',
				type: 'string',
				placeholder: 'e.g. 1080x1920, story or instagram-story',
			},
		],
	},
	{
		displayName: 'Sizes Names or IDs',
		name: 'sizes',
		type: 'multiOptions',
		default: [],
		required: true,
		displayOptions: { show: { ...show, resizeMode: ['sizes'] } },
		typeOptions: { loadOptionsMethod: 'getSizes', loadOptionsDependsOn: ['templateId.value'] },
		description:
			'Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		hint: 'Up to 10 sizes. With an expression: an array such as ["original", "story", "1200x630"].',
	},
	{
		displayName: 'Run as Job',
		name: 'runAsJob',
		type: 'boolean',
		default: false,
		displayOptions: { show },
		description:
			'Whether to queue the render and get a job ID at once (videos are always jobs). Turn on Wait for Completion to get the files in this step.',
	},
	{
		displayName: 'Wait for Completion',
		name: 'waitForCompletion',
		type: 'boolean',
		default: true,
		displayOptions: { show },
		description:
			'Whether to poll the render job until it finishes when the API answers with a job (a job render, or a video still rendering after 90 seconds). Off: output the job ID and status.',
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show },
		options: [
			{
				displayName: 'Download Files',
				name: 'download',
				type: 'boolean',
				default: false,
				description: 'Whether to also download each file as binary data (data, data_1, …)',
			},
			{
				displayName: 'File Name',
				name: 'name',
				type: 'string',
				default: '',
				placeholder: 'e.g. Jane Doe certificate',
				description:
					'A name for the files instead of a random one, for any format: the links end in it and downloaded files keep it. It is made safe for links (Jane-Doe-certificate.pdf), with -p2, -p3… when there are several files. The output’s name field is the safe name.',
			},
			{
				displayName: 'Frame Rate',
				name: 'frameRate',
				type: 'number',
				default: 30,
				typeOptions: { minValue: 1, maxValue: 30, numberPrecision: 0 },
				description:
					'Videos only: frames a second, 1 to 30. Without this option, 30 (GIF: 15). Fewer frames make a smaller file; the length and the credits stay the same.',
			},
			{
				displayName: 'From (Seconds)',
				name: 'from',
				type: 'number',
				default: 0,
				typeOptions: { minValue: 0 },
				description:
					'Videos only: render only the part of the video from this second on (see To). Credits count only that part. Not with Split Pages.',
			},
			{
				displayName: 'Length (Seconds)',
				name: 'length',
				type: 'number',
				default: 15,
				typeOptions: { minValue: 1, maxValue: 180 },
				description:
					'Videos only: how long the video lasts. The pages are stretched or shortened to fit, and the credits follow the new length. With Split Pages, each video lasts this long.',
			},
			{
				displayName: 'Pages',
				name: 'includePages',
				type: 'string',
				default: '',
				placeholder: 'e.g. 1, 3-4',
				description: 'Pages to render, from 1. All pages when empty. At most 20 per render.',
			},
			{
				displayName: 'Quality',
				name: 'quality',
				type: 'number',
				default: 90,
				typeOptions: { minValue: 1, maxValue: 100 },
				description:
					'Compression quality for JPEG, WebP and videos: higher is sharper and bigger. For a GIF it sets the number of colours. Not used for PNG and PDF. Without this option, each format keeps its usual quality.',
			},
			{
				displayName: 'Scale',
				name: 'scale',
				type: 'options',
				default: 1,
				description: 'Pixel density of images (2 = twice the canvas size)',
				options: [
					{ name: '1×', value: 1 },
					{ name: '2×', value: 2 },
					{ name: '3×', value: 3 },
				],
			},
			{
				displayName: 'Split Pages',
				name: 'splitPages',
				type: 'boolean',
				default: false,
				description:
					'Whether to make one video per page instead of one video of every page (videos only). Each page is rendered on its own, without transitions; the output lists every video, and durations gives each one’s length. Not with From, To or Subtitles File.',
			},
			{
				displayName: 'Subtitles File',
				name: 'subtitles',
				type: 'options',
				default: 'srt',
				description:
					'MP4 and WebM only: also store the subtitles as a file next to the video and return its URL. Not with Split Pages.',
				options: [
					{ name: 'SRT', value: 'srt' },
					{ name: 'WebVTT', value: 'vtt' },
				],
			},
			{
				displayName: 'Timeout (Seconds)',
				name: 'timeout',
				type: 'number',
				default: 600,
				typeOptions: { minValue: 5 },
				description: 'How long Wait for Completion polls before giving up (the job keeps running)',
			},
			{
				displayName: 'To (Seconds)',
				name: 'to',
				type: 'number',
				default: 10,
				typeOptions: { minValue: 0 },
				description:
					'Videos only: end the part at this second of the video (see From). Must be after From. Without this option, the part goes to the end. Not with Split Pages.',
			},
			{
				displayName: 'Webhook URL',
				name: 'webhookUrl',
				type: 'string',
				default: '',
				placeholder: 'https://example.com/render-done',
				description:
					'Jobs only (Run as Job, or a video): the API POSTs { event, job } here when the job ends. Public HTTPS address.',
			},
		],
	},
];
