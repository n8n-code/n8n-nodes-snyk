import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { usersDescription } from './resources/users';
import { groupsDescription } from './resources/groups';
import { organizationsDescription } from './resources/organizations';
import { integrationsDescription } from './resources/integrations';
import { importProjectsDescription } from './resources/import-projects';
import { projectsDescription } from './resources/projects';
import { dependenciesDescription } from './resources/dependencies';
import { licensesDescription } from './resources/licenses';
import { entitlementsDescription } from './resources/entitlements';
import { testDescription } from './resources/test';
import { monitorDescription } from './resources/monitor';
import { reportingApiDescription } from './resources/reporting-api';
import { auditLogsDescription } from './resources/audit-logs';
import { webhooksDescription } from './resources/webhooks';

export class Snyk implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Snyk',
		name: 'N8nDevSnyk',
		icon: { light: 'file:./snyk.svg', dark: 'file:./snyk.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Snyk API is available to customers on Business and Enterprise plans and allows you to programatically integrate with Snyk',
		defaults: { name: 'Snyk' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevSnykApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Users",
					"value": "Users",
					"description": "For more information users and different user types see [Snyk docs](https://docs.snyk.io/introducing-snyk/snyks-core-concepts/groups-organizations-and-users#user-access-member-types)."
				},
				{
					"name": "Groups",
					"value": "Groups",
					"description": "Groups can contain multiple organizations, allowing you to collaborate with multiple teams. For more information on Groups, organizations, and users see [Snyk docs](https://docs.snyk.io/introducing-snyk/snyks-core-concepts/groups-organizations-and-users)."
				},
				{
					"name": "Organizations",
					"value": "Organizations",
					"description": "For more information on organizations see [Snyk docs](https://docs.snyk.io/introducing-snyk/snyks-core-concepts/groups-organizations-and-users#snyk-organizations)."
				},
				{
					"name": "Integrations",
					"value": "Integrations",
					"description": "Integrations are connections to places where code lives. They can be configured from the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) page."
				},
				{
					"name": "Import Projects",
					"value": "Import Projects",
					"description": "Import projects into Snyk. Projects can be Git repositories, Docker images, containers, configuration files and much more. See the [Projects and Targets documentation](https://docs.snyk.io/getting-started/introduction-to-snyk-projects#targets) for more information. A typical import would start with requesting a target to be processed and then polling the Import Job API for further details on completion and resulting Snyk projects."
				},
				{
					"name": "Projects",
					"value": "Projects",
					"description": "A project is a package that is actively tracked by Snyk."
				},
				{
					"name": "Dependencies",
					"value": "Dependencies",
					"description": "Dependencies are packages/modules that your projects depend on.\n\nCurrent rate limit is up to 150 requests per minute, per user.\nFor more information about rate-limiting see: [https://snyk.docs.apiary.io/#introduction/rate-limiting](https://snyk.docs.apiary.io/#introduction/rate-limiting)"
				},
				{
					"name": "Licenses",
					"value": "Licenses",
					"description": "The licenses which the packages/modules in your projects use."
				},
				{
					"name": "Entitlements",
					"value": "Entitlements",
					"description": "Entitlements are specific abilities an organization has enabled."
				},
				{
					"name": "Test",
					"value": "Test",
					"description": "Test a package for issues with Snyk."
				},
				{
					"name": "Monitor",
					"value": "Monitor",
					"description": "Snyk constantly discloses new vulnerabilities. Monitor gives you a way to regularly test your project for\nnew vulnerabilities and be alerted when action is required in order to keep your project secure."
				},
				{
					"name": "Reporting API",
					"value": "Reporting API",
					"description": "Note: The endpoints in this category only support Snyk legacy reporting, not the latest release.\n\nThe reporting API powers our reports section.\n\nWith it you can find answers to questions like how many issues your organisation has, or how many tests have been conducted in a given time frame.\n\nCurrent rate limit is up to 70 requests per minute, per user.\nAll requests above the limit will get a response with status code `429` - `Too many requests` until requests stop for the duration of the rate-limiting interval (currently a minute).\nFor more information about rate-limiting see: [https://snyk.docs.apiary.io/#introduction/rate-limiting](https://snyk.docs.apiary.io/#introduction/rate-limiting)"
				},
				{
					"name": "Audit Logs",
					"value": "Audit Logs",
					"description": "Get audit logs of your group or organization. Logs are only available for past 3 months. Note that the API returns personally identifiable information and requires the use of either a personal Snyk API token or a Snyk service account token with Group Admin level permission."
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": "## Intro\n\n> Warning: the webhooks feature is currently in beta. While in this status, we may change the API and the structure of webhook payloads at any time, without notice.\n\nWebhooks allow you to be notified of events taking place in the Snyk system and react to changes in your projects.\n\nWebhooks associate an event type with a URL. When something triggers that event type, Snyk sends an HTTP POST request to the URL with a payload containing information about the event. Currently supported targets/scan types are Open Source and container.\n\n## Who can access this feature?\n\nOnly Business and Enterprise customers.\n\n## Configuring webhooks\n\nWebhooks can be configured using our API at organization level, by organization admins."
				}
			],
			"default": ""
		},
		...usersDescription,
		...groupsDescription,
		...organizationsDescription,
		...integrationsDescription,
		...importProjectsDescription,
		...projectsDescription,
		...dependenciesDescription,
		...licensesDescription,
		...entitlementsDescription,
		...testDescription,
		...monitorDescription,
		...reportingApiDescription,
		...auditLogsDescription,
		...webhooksDescription
		],
	};
}
