import type { INodeProperties } from 'n8n-workflow';

export const dependenciesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					]
				}
			},
			"options": [
				{
					"name": "List All Dependencies",
					"value": "List All Dependencies",
					"action": "List all dependencies",
					"description": "List all dependencies",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/dependencies"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /org/{orgId}/dependencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list projects for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "The field to sort results by.",
			"default": "dependency",
			"type": "options",
			"options": [
				{
					"name": "Projects",
					"value": "projects"
				},
				{
					"name": "Dependency",
					"value": "dependency"
				},
				{
					"name": "Severity",
					"value": "severity"
				},
				{
					"name": "Dependencies With Issues",
					"value": "dependenciesWithIssues"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sortBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The direction to sort results by.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to fetch.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to fetch per page (maximum is 1000).",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "perPage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"languages\": [\n    null\n  ],\n  \"severity\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dependencies"
					],
					"operation": [
						"List All Dependencies"
					]
				}
			}
		},
];
