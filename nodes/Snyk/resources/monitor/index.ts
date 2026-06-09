import type { INodeProperties } from 'n8n-workflow';

export const monitorDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Monitor"
					]
				}
			},
			"options": [
				{
					"name": "Monitor Dep Graph",
					"value": "Monitor Dep Graph",
					"action": "Monitor Dep Graph",
					"description": "Use this endpoint to monitor a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/monitor/dep-graph"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /monitor/dep-graph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Monitor"
					],
					"operation": [
						"Monitor Dep Graph"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "The organization to test the package with. See \"The Snyk organization for a request\" above.",
			"default": "9695cbb1-3a87-4d6f-8ae1-61a1c37ee9f7",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "org",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Monitor"
					],
					"operation": [
						"Monitor Dep Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Dep Graph",
			"name": "depGraph",
			"type": "json",
			"default": "{\n  \"graph\": {\n    \"nodes\": [\n      null\n    ]\n  },\n  \"pkgManager\": {\n    \"repositories\": [\n      null\n    ]\n  },\n  \"pkgs\": [\n    null\n  ]\n}",
			"description": "A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.",
			"routing": {
				"send": {
					"property": "depGraph",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Monitor"
					],
					"operation": [
						"Monitor Dep Graph"
					]
				}
			}
		},
		{
			"displayName": "Meta",
			"name": "meta",
			"type": "json",
			"default": "{}",
			"description": "Project metadata",
			"routing": {
				"send": {
					"property": "meta",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Monitor"
					],
					"operation": [
						"Monitor Dep Graph"
					]
				}
			}
		},
];
