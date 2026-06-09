import type { INodeProperties } from 'n8n-workflow';

export const reportingApiDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Counts",
					"value": "Get Issue Counts",
					"action": "Get issue counts",
					"description": "Get issue counts",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/counts/issues"
						}
					}
				},
				{
					"name": "Get Latest Issue Counts",
					"value": "Get Latest Issue Counts",
					"action": "Get latest issue counts",
					"description": "Get latest issue counts",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/counts/issues/latest"
						}
					}
				},
				{
					"name": "Get Project Counts",
					"value": "Get Project Counts",
					"action": "Get project counts",
					"description": "Get project counts",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/counts/projects"
						}
					}
				},
				{
					"name": "Get Latest Project Counts",
					"value": "Get Latest Project Counts",
					"action": "Get latest project counts",
					"description": "Get latest project counts",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/counts/projects/latest"
						}
					}
				},
				{
					"name": "Get Test Counts",
					"value": "Get Test Counts",
					"action": "Get test counts",
					"description": "Get test counts",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/counts/tests"
						}
					}
				},
				{
					"name": "Get List Of Issues",
					"value": "Get List Of Issues",
					"action": "Get list of issues",
					"description": "Get list of issues",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/issues/"
						}
					}
				},
				{
					"name": "Get List Of Latest Issues",
					"value": "Get List Of Latest Issues",
					"action": "Get list of latest issues",
					"description": "Get list of latest issues",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reporting/issues/latest"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /reporting/counts/issues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "The date you wish to fetch results from, in the format `YYYY-MM-DD`",
			"default": "2017-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "The date you wish to fetch results until, in the format `YYYY-MM-DD`",
			"default": "2017-07-03",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"description": "The field to group results by",
			"default": "severity",
			"type": "options",
			"options": [
				{
					"name": "Severity",
					"value": "severity"
				},
				{
					"name": "Fixable",
					"value": "fixable"
				},
				{
					"name": "Project Severity Fixable",
					"value": "project,[severity|fixable]"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "groupBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"languages\": [\n    null\n  ],\n  \"priorityScore\": {},\n  \"severity\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/counts/issues/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Latest Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"description": "The field to group results by",
			"default": "severity",
			"type": "options",
			"options": [
				{
					"name": "Severity",
					"value": "severity"
				},
				{
					"name": "Fixable",
					"value": "fixable"
				},
				{
					"name": "Project Severity Fixable",
					"value": "project,[severity|fixable]"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "groupBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Latest Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"languages\": [\n    null\n  ],\n  \"priorityScore\": {},\n  \"severity\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get Latest Issue Counts"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/counts/projects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Project Counts"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "The date you wish to fetch results from, in the format `YYYY-MM-DD`",
			"default": "2017-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Project Counts"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "The date you wish to fetch results until, in the format `YYYY-MM-DD`",
			"default": "2017-07-03",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Project Counts"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"languages\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get Project Counts"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/counts/projects/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Latest Project Counts"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"languages\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get Latest Project Counts"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/counts/tests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Test Counts"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "The date you wish to count tests from, in the format `YYYY-MM-DD`",
			"default": "2017-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Test Counts"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "The date you wish to count tests until, in the format `YYYY-MM-DD`",
			"default": "2017-07-03",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Test Counts"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"description": "The field to group results by",
			"default": "isPrivate",
			"type": "options",
			"options": [
				{
					"name": "Is Private",
					"value": "isPrivate"
				},
				{
					"name": "Issues Prevented",
					"value": "issuesPrevented"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "groupBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get Test Counts"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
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
						"Reporting API"
					],
					"operation": [
						"Get Test Counts"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/issues/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "The date you wish to fetch results from, in the format `YYYY-MM-DD`",
			"default": "2017-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "The date you wish to fetch results until, in the format `YYYY-MM-DD`",
			"default": "2017-07-07",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to request",
			"default": "1",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return per page (Maximum: 1000)",
			"default": "100",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "The key to sort results by",
			"default": "issueTitle",
			"type": "options",
			"options": [
				{
					"name": "Severity",
					"value": "severity"
				},
				{
					"name": "Issue Title",
					"value": "issueTitle"
				},
				{
					"name": "Project Name",
					"value": "projectName"
				},
				{
					"name": "Is Fixed",
					"value": "isFixed"
				},
				{
					"name": "Is Patched",
					"value": "isPatched"
				},
				{
					"name": "Is Ignored",
					"value": "isIgnored"
				},
				{
					"name": "Introduced Date",
					"value": "introducedDate"
				},
				{
					"name": "Is Upgradable",
					"value": "isUpgradable"
				},
				{
					"name": "Is Patchable",
					"value": "isPatchable"
				},
				{
					"name": "Priority Score",
					"value": "priorityScore"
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The direction to sort results.",
			"default": "asc",
			"type": "string",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"description": "Set to issue to group the same issue in multiple projects",
			"default": "issue",
			"type": "options",
			"options": [
				{
					"name": "Issue",
					"value": "issue"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "groupBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"exploitMaturity\": [\n    null\n  ],\n  \"languages\": [\n    null\n  ],\n  \"priorityScore\": {},\n  \"severity\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Issues"
					]
				}
			}
		},
		{
			"displayName": "POST /reporting/issues/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to request",
			"default": "1",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return per page (Maximum: 1000)",
			"default": "100",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "The key to sort results by",
			"default": "issueTitle",
			"type": "options",
			"options": [
				{
					"name": "Severity",
					"value": "severity"
				},
				{
					"name": "Issue Title",
					"value": "issueTitle"
				},
				{
					"name": "Project Name",
					"value": "projectName"
				},
				{
					"name": "Is Fixed",
					"value": "isFixed"
				},
				{
					"name": "Is Patched",
					"value": "isPatched"
				},
				{
					"name": "Is Ignored",
					"value": "isIgnored"
				},
				{
					"name": "Introduced Date",
					"value": "introducedDate"
				},
				{
					"name": "Is Upgradable",
					"value": "isUpgradable"
				},
				{
					"name": "Is Patchable",
					"value": "isPatchable"
				},
				{
					"name": "Priority Score",
					"value": "priorityScore"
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "The direction to sort results.",
			"default": "asc",
			"type": "string",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Group By",
			"name": "groupBy",
			"description": "Set to issue to group the same issue in multiple projects",
			"default": "issue",
			"type": "options",
			"options": [
				{
					"name": "Issue",
					"value": "issue"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "groupBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"exploitMaturity\": [\n    null\n  ],\n  \"languages\": [\n    null\n  ],\n  \"priorityScore\": {},\n  \"severity\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Reporting API"
					],
					"operation": [
						"Get List Of Latest Issues"
					]
				}
			}
		},
];
