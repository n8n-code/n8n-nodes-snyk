import type { INodeProperties } from 'n8n-workflow';

export const importProjectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					]
				}
			},
			"options": [
				{
					"name": "Import Targets",
					"value": "Import Targets",
					"action": "Import targets",
					"description": "Import targets",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/import"
						}
					}
				},
				{
					"name": "Get Import Job Details",
					"value": "Get Import Job Details",
					"action": "Get import job details",
					"description": "Get import job details",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/import/{{$parameter[\"jobId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /org/{orgId}/integrations/{integrationId}/import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured.",
			"default": "9a3e5d90-b782-468a-a042-9a2073736f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "Exclusion Globs",
			"name": "exclusionGlobs",
			"type": "string",
			"default": "",
			"description": "a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to \"fixtures, tests, \\_\\_tests\\_\\_, node_modules\". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.",
			"routing": {
				"send": {
					"property": "exclusionGlobs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "an array of file objects",
			"routing": {
				"send": {
					"property": "files",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "Target",
			"name": "target",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Import Targets"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/integrations/{integrationId}/import/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Get Import Job Details"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Get Import Job Details"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured.",
			"default": "9a3e5d90-b782-468a-a042-9a2073736f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Get Import Job Details"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": "The ID of the job. This can be found in the Location response header from the corresponding POST request that triggered the import job.",
			"default": "1a325d9d-b782-468a-a242-9a2073734f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Import Projects"
					],
					"operation": [
						"Get Import Job Details"
					]
				}
			}
		},
];
