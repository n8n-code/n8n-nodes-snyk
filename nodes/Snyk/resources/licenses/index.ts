import type { INodeProperties } from 'n8n-workflow';

export const licensesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Licenses"
					]
				}
			},
			"options": [
				{
					"name": "List All Licenses",
					"value": "List All Licenses",
					"action": "List all licenses",
					"description": "List all licenses",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/licenses"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /org/{orgId}/licenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Licenses"
					],
					"operation": [
						"List All Licenses"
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
						"Licenses"
					],
					"operation": [
						"List All Licenses"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "The field to sort results by.",
			"default": "license",
			"type": "options",
			"options": [
				{
					"name": "License",
					"value": "license"
				},
				{
					"name": "Dependencies",
					"value": "dependencies"
				},
				{
					"name": "Projects",
					"value": "projects"
				},
				{
					"name": "Severity",
					"value": "severity"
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
						"Licenses"
					],
					"operation": [
						"List All Licenses"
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
						"Licenses"
					],
					"operation": [
						"List All Licenses"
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
						"Licenses"
					],
					"operation": [
						"List All Licenses"
					]
				}
			}
		},
];
