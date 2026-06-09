import type { INodeProperties } from 'n8n-workflow';

export const entitlementsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					]
				}
			},
			"options": [
				{
					"name": "Get An Organizations Entitlement Value",
					"value": "Get An Organizations Entitlement Value",
					"action": "Get an organization's entitlement value",
					"description": "Get an organization's entitlement value",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/entitlement/{{$parameter[\"entitlementKey\"]}}"
						}
					}
				},
				{
					"name": "List All Entitlements",
					"value": "List All Entitlements",
					"action": "List all entitlements",
					"description": "List all entitlements",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/entitlements"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /org/{orgId}/entitlement/{entitlementKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					],
					"operation": [
						"Get An Organizations Entitlement Value"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to query the entitlement for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					],
					"operation": [
						"Get An Organizations Entitlement Value"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Key",
			"name": "entitlementKey",
			"required": true,
			"description": "The entitlement to query.",
			"default": "reports",
			"type": "options",
			"options": [
				{
					"name": "Licenses",
					"value": "licenses"
				},
				{
					"name": "Reports",
					"value": "reports"
				},
				{
					"name": "Full Vuln DB",
					"value": "fullVulnDB"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					],
					"operation": [
						"Get An Organizations Entitlement Value"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/entitlements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					],
					"operation": [
						"List All Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list entitlements for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Entitlements"
					],
					"operation": [
						"List All Entitlements"
					]
				}
			}
		},
];
