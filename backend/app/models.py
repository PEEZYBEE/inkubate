from dataclasses import asdict, dataclass
from typing import Any


@dataclass
class ServiceOffering:
	title: str
	summary: str
	outcomes: list[str]


@dataclass
class ApproachPillar:
	title: str
	detail: str


@dataclass
class DeliveryTask:
	title: str
	objective: str


@dataclass
class TeamMember:
	name: str
	role: str
	bio: str
	highlights: list[str]


@dataclass
class CaseStudy:
	client: str
	mandate: str
	impact: str
	timeline: str
	sector: str


SERVICES = [
	ServiceOffering(
		title="Corporate Finance",
		summary="Feasibility, valuation, and transaction support for complex investments.",
		outcomes=[
			"Integrated financial projections",
			"Buy-side and sell-side support",
			"Bankable business plans",
		],
	),
	ServiceOffering(
		title="Capital Raising",
		summary="Bankable plans and investor-ready documentation for debt and equity.",
		outcomes=[
			"Debt and equity structuring",
			"Investor targeting strategy",
			"Investment committee support",
		],
	),
	ServiceOffering(
		title="Hospitality Advisory",
		summary="End-to-end hotel development support from concept to post-opening.",
		outcomes=[
			"Feasibility and product positioning",
			"Operator selection and negotiation",
			"Pre-opening and post-opening support",
		],
	),
	ServiceOffering(
		title="Project Management",
		summary="Structured delivery frameworks that keep projects on time and within budget.",
		outcomes=[
			"Work plans and critical path control",
			"Centralized stakeholder reporting",
			"Execution risk management",
		],
	),
	ServiceOffering(
		title="Strategy",
		summary="Evidence-based strategy translated into practical implementation plans.",
		outcomes=[
			"Growth and performance strategy",
			"Implementation roadmaps",
			"Performance frameworks",
		],
	),
	ServiceOffering(
		title="Training",
		summary="Executive-level training in modeling, risk, planning, and performance.",
		outcomes=[
			"PPP and project finance training",
			"Advanced financial modeling",
			"Risk and controls capability building",
		],
	),
	ServiceOffering(
		title="Research",
		summary="Targeted research that improves decision quality and investment confidence.",
		outcomes=[
			"Market demand analysis",
			"Benchmarking and competitor mapping",
			"Decision memos for boards and investors",
		],
	),
	ServiceOffering(
		title="Venture Support",
		summary="Seed and early-stage advisory for high potential businesses.",
		outcomes=[
			"Investment readiness support",
			"Commercial model validation",
			"Founder strategy advisory",
		],
	),
]

APPROACH = [
	ApproachPillar(
		title="Outstanding Thinking",
		detail="Best-in-class, evidence-based thinking to design tailored solutions.",
	),
	ApproachPillar(
		title="Honesty",
		detail="Unbiased advice grounded in facts, experience, and commercial realism.",
	),
	ApproachPillar(
		title="Relationships",
		detail="Long-term partnerships built on trust, communication, and delivery.",
	),
]

DELIVERY_TASKS = [
	DeliveryTask(
		title="Task 1: Market and Feasibility",
		objective="Define demand drivers, product fit, and bankable economics.",
	),
	DeliveryTask(
		title="Task 2: Hotel Design Support",
		objective="Improve design efficiency, operations flow, and investment performance.",
	),
	DeliveryTask(
		title="Task 3: Operator Selection",
		objective="Identify and negotiate best-fit operators and commercial terms.",
	),
	DeliveryTask(
		title="Task 4: Standards and Systems",
		objective="Develop SOPs and systems for quality, control, and reporting.",
	),
	DeliveryTask(
		title="Task 5: Staffing",
		objective="Build organization structures, staffing plans, and remuneration frameworks.",
	),
	DeliveryTask(
		title="Task 6: Pre-Opening Support",
		objective="Coordinate opening readiness, suppliers, and execution milestones.",
	),
	DeliveryTask(
		title="Task 7: Post-Opening Support",
		objective="Stabilize operations, support management teams, and improve occupancy.",
	),
	DeliveryTask(
		title="Task 8: Tax Exemption Support",
		objective="Coordinate import duty exemption process for qualifying developments.",
	),
]

TEAM = [
	TeamMember(
		name="Edwin Nyanducha",
		role="Founder and Principal Consultant",
		bio="Corporate finance and development advisor with 20+ years across valuation, strategy, and deal execution.",
		highlights=[
			"Former PwC and Deloitte experience",
			"Led major hospitality and transaction assignments",
			"Specialist in feasibility and capital strategy",
		],
	),
	TeamMember(
		name="Peter Simon Ngori",
		role="Principal Consultant, Hospitality",
		bio="Veteran hotel operator and advisor with deep pre-opening, operations, and management agreement expertise.",
		highlights=[
			"40+ years in hospitality operations",
			"Former CEO and regional operator leadership",
			"Special advisor for high-end hotel projects",
		],
	),
	TeamMember(
		name="Joseph Mbogo",
		role="Principal Consultant, Financial Modeling",
		bio="Finance and strategy consultant known for advanced modeling and investor documentation.",
		highlights=[
			"MBA strategic management background",
			"Regional trainer in financial modeling",
			"Expert in investor-ready documentation",
		],
	),
]

CASE_STUDIES = [
	CaseStudy(
		client="Somerset Westview Nairobi",
		mandate="End-to-end development management and operator selection support.",
		impact="Supported a KES 3.8B development from concept to launch with strong stabilized occupancy.",
		timeline="2016-2022",
		sector="Hospitality",
	),
	CaseStudy(
		client="Source of the Nile",
		mandate="Operations and investment financial modeling for a large capital call.",
		impact="Built decision-grade model supporting a USD 20M capital raise process.",
		timeline="2023",
		sector="Aquaculture Finance",
	),
	CaseStudy(
		client="680 Hotel Buyout",
		mandate="Valuation and transaction strategy advisory for acquisition.",
		impact="Negotiation support that enabled value-based price discovery and deal progress.",
		timeline="2019-2020",
		sector="Hospitality",
	),
	CaseStudy(
		client="Engineers Board of Kenya",
		mandate="Project finance for PPP training and practical capacity development.",
		impact="Strengthened appraisal and modeling capabilities for public infrastructure financing.",
		timeline="2018",
		sector="Public Sector",
	),
	CaseStudy(
		client="Hyatt House and Hyatt Place Support",
		mandate="Financial projections and management agreement negotiation support.",
		impact="Enabled owners to evaluate operating structures and negotiate commercially sound terms.",
		timeline="2016-2018",
		sector="Hospitality",
	),
]

PUBLICATIONS = [
	{
		"title": "How to Build a High End, Profitable Hotel",
		"summary": "A practical paper on positioning, economics, and execution discipline for upscale hospitality investments.",
		"url": "https://inkubate.co.ke/downloads/HOW%20TO%20BUILD%20A%20HIGH%20END%20PROFITABLE%20HOTEL.pdf",
		"type": "PDF",
	},
	{
		"title": "Capacity Building for Entrepreneurship in Sub Saharan Africa",
		"summary": "A perspective on capability-building models that translate entrepreneurship training into outcomes.",
		"url": "https://inkubate.co.ke/downloads/Capacity%20Building%20for%20Entrepreneurship%20in%20Sub%20Saharan%20Africa.pdf",
		"type": "PDF",
	},
]

DOWNLOADS = [
	{
		"title": "Inkubate Capability Statement",
		"url": "/docs/inkubate-capability-statement.md",
		"type": "Document",
	},
	{
		"title": "Hospitality Advisory Profile",
		"url": "/docs/inkubate-hospitality-advisory-profile.md",
		"type": "Document",
	},
]

PROFILE = {
	"name": "Inkubate Ltd",
	"tagline": "Advisory. Strategy. Transaction Support. Capital Raising.",
	"description": "Inkubate is a boutique advisory firm helping clients de-risk, structure, and execute complex investments in hospitality, real estate, and corporate finance.",
	"heroStatement": "We turn high-stakes concepts into bankable, executable, and profitable outcomes.",
	"contact": {
		"address": "Braham Court, State House Road, Nairobi, Kenya",
		"poBox": "P.O. Box 74768 - 00200, Nairobi, Kenya",
		"officePhone": "+254-02-2727000 | 2012571 | 2720271",
		"mobilePhone": "+254-713-136536 / +254-770-425184",
		"email": "info@inkubate.co.ke",
	},
	"metrics": [
		{"label": "Years of experience", "value": "20+"},
		{"label": "Complex assignments", "value": "100+"},
		{"label": "Capital advisory exposure", "value": "USD 100M+"},
		{"label": "Coverage", "value": "Kenya and regional markets"},
	],
	"whyInkubate": [
		"Solid and realistic project plans",
		"Aggressive delivery discipline",
		"Clear communication with stakeholders",
		"Technology-enabled project controls",
	],
}


def as_payload() -> dict[str, Any]:
	return {
		"profile": PROFILE,
		"services": [asdict(service) for service in SERVICES],
		"approach": [asdict(pillar) for pillar in APPROACH],
		"deliveryTasks": [asdict(task) for task in DELIVERY_TASKS],
		"team": [asdict(member) for member in TEAM],
		"caseStudies": [asdict(case_study) for case_study in CASE_STUDIES],
		"publications": PUBLICATIONS,
		"downloads": DOWNLOADS,
	}
