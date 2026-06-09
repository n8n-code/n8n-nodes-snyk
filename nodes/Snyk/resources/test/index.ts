import type { INodeProperties } from 'n8n-workflow';

export const testDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					]
				}
			},
			"options": [
				{
					"name": "Test Composer JSON Composer Lock File",
					"value": "Test Composer JSON Composer Lock File",
					"action": "Test composer.json & composer.lock file",
					"description": "You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a \"target\" `composer.json` and a `composer.lock`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/composer"
						}
					}
				},
				{
					"name": "Test Dep Graph",
					"value": "Test Dep Graph",
					"action": "Test Dep Graph",
					"description": "Use this endpoint to find issues in a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/dep-graph"
						}
					}
				},
				{
					"name": "Test Gopkg Toml Gopkg Lock File",
					"value": "Test Gopkg Toml Gopkg Lock File",
					"action": "Test Gopkg.toml & Gopkg.lock File",
					"description": "You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a \"target\" `Gopkg.toml` and a `Gopkg.lock`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/golangdep"
						}
					}
				},
				{
					"name": "Test Vendor JSON File",
					"value": "Test Vendor JSON File",
					"action": "Test vendor.json File",
					"description": "You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a \"target\" `vendor.json`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/govendor"
						}
					}
				},
				{
					"name": "Test Gradle File",
					"value": "Test Gradle File",
					"action": "Test gradle file",
					"description": "You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the \"target\" `build.gradle`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/gradle"
						}
					}
				},
				{
					"name": "Test For Issues In A Public Package By Group Name And Version",
					"value": "Test For Issues In A Public Package By Group Name And Version",
					"action": "Test for issues in a public package by group, name and version",
					"description": "You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See \"Maven\" above for details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/gradle/{{$parameter[\"group\"]}}/{{$parameter[\"name\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Maven File",
					"value": "Test Maven File",
					"action": "Test maven file",
					"description": "You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the \"target\" `pom.xml`.\n\nAdditional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/maven"
						}
					}
				},
				{
					"name": "Test For Issues In A Public Package By Group ID Artifact ID And Version",
					"value": "Test For Issues In A Public Package By Group ID Artifact ID And Version",
					"action": "Test for issues in a public package by group id, artifact id and version",
					"description": "You can test `maven` packages for issues according to their [coordinates](https://maven.apache.org/pom.html#Maven_Coordinates): group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/maven/{{$parameter[\"groupId\"]}}/{{$parameter[\"artifactId\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Package JSON Package Lock JSON File",
					"value": "Test Package JSON Package Lock JSON File",
					"action": "Test package.json & package-lock.json File",
					"description": "You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a \"target\" `package.json` and optionally a `package-lock.json`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/npm"
						}
					}
				},
				{
					"name": "Test For Issues In A Public Package By Name And Version",
					"value": "Test For Issues In A Public Package By Name And Version",
					"action": "Test for issues in a public package by name and version",
					"description": "You can test `npm` packages for issues according to their name and version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/npm/{{$parameter[\"packageName\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Requirements Txt File",
					"value": "Test Requirements Txt File",
					"action": "Test requirements.txt file",
					"description": "You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the \"target\" `requirements.txt`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/pip"
						}
					}
				},
				{
					"name": "GET Test Pip",
					"value": "GET Test Pip",
					"action": "Test for issues in a public package by name and version",
					"description": "You can test `pip` packages for issues according to their name and version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/pip/{{$parameter[\"packageName\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Gemfile Lock File",
					"value": "Test Gemfile Lock File",
					"action": "Test gemfile.lock file",
					"description": "You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the \"target\" `Gemfile.lock`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/rubygems"
						}
					}
				},
				{
					"name": "Test For Issues In A Public Gem By Name And Version",
					"value": "Test For Issues In A Public Gem By Name And Version",
					"action": "Test for issues in a public gem by name and version",
					"description": "You can test `rubygems` packages for issues according to their name and version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/rubygems/{{$parameter[\"gemName\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Sbt File",
					"value": "Test Sbt File",
					"action": "Test sbt file",
					"description": "You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the \"target\" `build.sbt`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/sbt"
						}
					}
				},
				{
					"name": "GET Test Sbt",
					"value": "GET Test Sbt",
					"action": "Test for issues in a public package by group id, artifact id and version",
					"description": "You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See \"Maven\" above for details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/test/sbt/{{$parameter[\"groupId\"]}}/{{$parameter[\"artifactId\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Test Package JSON Yarn Lock File",
					"value": "Test Package JSON Yarn Lock File",
					"action": "Test package.json & yarn.lock File",
					"description": "You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a \"target\" `package.json` and a `yarn.lock`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/test/yarn"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /test/composer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Composer JSON Composer Lock File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Composer JSON Composer Lock File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"additional\": [\n    null\n  ],\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Composer JSON Composer Lock File"
					]
				}
			}
		},
		{
			"displayName": "POST /test/dep-graph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Dep Graph"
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
						"Test"
					],
					"operation": [
						"Test Dep Graph"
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
						"Test"
					],
					"operation": [
						"Test Dep Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /test/golangdep",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gopkg Toml Gopkg Lock File"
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
						"Test"
					],
					"operation": [
						"Test Gopkg Toml Gopkg Lock File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gopkg Toml Gopkg Lock File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"additional\": [\n    null\n  ],\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Gopkg Toml Gopkg Lock File"
					]
				}
			}
		},
		{
			"displayName": "POST /test/govendor",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Vendor JSON File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Vendor JSON File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Vendor JSON File"
					]
				}
			}
		},
		{
			"displayName": "POST /test/gradle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gradle File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gradle File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Gradle File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/gradle/{group}/{name}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"required": true,
			"description": "The package's group ID.",
			"default": "org.apache.flex.blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The package's artifact ID.",
			"default": "blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The package version to test.",
			"default": "4.7.2",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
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
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"description": "The repository hosting this package. The default value is Maven Central. More than one value is supported, in order.",
			"default": "https://repo1.maven.org/maven2",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repository",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group Name And Version"
					]
				}
			}
		},
		{
			"displayName": "POST /test/maven",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Maven File"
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
						"Test"
					],
					"operation": [
						"Test Maven File"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"description": "The Maven repository hosting this package. The default value is Maven Central. More than one value is supported, in order.",
			"default": "https://repo1.maven.org/maven2",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repository",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Maven File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Maven File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"additional\": [\n    null\n  ],\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Maven File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/maven/{groupId}/{artifactId}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The package's group ID.",
			"default": "org.apache.flex.blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
					]
				}
			}
		},
		{
			"displayName": "Artifact ID",
			"name": "artifactId",
			"required": true,
			"description": "The package's artifact ID.",
			"default": "blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The package version to test.",
			"default": "4.7.2",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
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
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"description": "The Maven repository hosting this package. The default value is Maven Central. More than one value is supported, in order.",
			"default": "https://repo1.maven.org/maven2",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repository",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Group ID Artifact ID And Version"
					]
				}
			}
		},
		{
			"displayName": "POST /test/npm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Package JSON Package Lock JSON File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Package JSON Package Lock JSON File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"additional\": [\n    null\n  ],\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Package JSON Package Lock JSON File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/npm/{packageName}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Package Name",
			"name": "packageName",
			"required": true,
			"description": "The package name. For scoped packages, **must** be url-encoded, so to test \"@angular/core\" version 4.3.2, one should `GET /test/npm/%40angular%2Fcore/4.3.2`.",
			"default": "ms",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The Package version to test.",
			"default": "0.7.0",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Name And Version"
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
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Package By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "POST /test/pip",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Requirements Txt File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Requirements Txt File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Requirements Txt File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/pip/{packageName}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Pip"
					]
				}
			}
		},
		{
			"displayName": "Package Name",
			"name": "packageName",
			"required": true,
			"description": "The package name.",
			"default": "rsa",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Pip"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The Package version to test.",
			"default": "3.3",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Pip"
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
						"Test"
					],
					"operation": [
						"GET Test Pip"
					]
				}
			}
		},
		{
			"displayName": "POST /test/rubygems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gemfile Lock File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gemfile Lock File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Gemfile Lock File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/rubygems/{gemName}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Gem By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Gem Name",
			"name": "gemName",
			"required": true,
			"description": "The gem name.",
			"default": "rails-html-sanitizer",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Gem By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The gem version to test.",
			"default": "1.0.3",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Gem By Name And Version"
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
						"Test"
					],
					"operation": [
						"Test For Issues In A Public Gem By Name And Version"
					]
				}
			}
		},
		{
			"displayName": "POST /test/sbt",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Sbt File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "base64",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Sbt File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Sbt File"
					]
				}
			}
		},
		{
			"displayName": "GET /test/sbt/{groupId}/{artifactId}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Sbt"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The package's group ID.",
			"default": "org.apache.flex.blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Sbt"
					]
				}
			}
		},
		{
			"displayName": "Artifact ID",
			"name": "artifactId",
			"required": true,
			"description": "The package's artifact ID.",
			"default": "blazeds",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Sbt"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The package version to test.",
			"default": "4.7.2",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Sbt"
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
						"Test"
					],
					"operation": [
						"GET Test Sbt"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"description": "The repository hosting this package. The default value is Maven Central. More than one value is supported, in order.",
			"default": "https://repo1.maven.org/maven2",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repository",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"GET Test Sbt"
					]
				}
			}
		},
		{
			"displayName": "POST /test/yarn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Package JSON Yarn Lock File"
					]
				}
			}
		},
		{
			"displayName": "Encoding",
			"name": "encoding",
			"type": "options",
			"default": "plain",
			"description": "the encoding for the manifest files sent.",
			"options": [
				{
					"name": "Plain",
					"value": "plain"
				},
				{
					"name": "Base 64",
					"value": "base64"
				}
			],
			"routing": {
				"send": {
					"property": "encoding",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Package JSON Yarn Lock File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Files",
			"name": "files",
			"type": "json",
			"default": "{\n  \"additional\": [\n    null\n  ],\n  \"target\": {}\n}",
			"description": "The manifest files:",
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
						"Test"
					],
					"operation": [
						"Test Package JSON Yarn Lock File"
					]
				}
			}
		},
];
