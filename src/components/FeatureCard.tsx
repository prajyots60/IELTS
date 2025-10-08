import React from "react";


export type FeatureCardProps = {
icon: string;
title: string;
description: string;
accent?: "sky" | "emerald" | "violet" | "amber";
className?: string;
};


const FeatureCard = ({
icon,
title,
description,
accent = "sky",
className = "",
}: FeatureCardProps) => {
const accentClass = `accent-${accent}`;


return (
<article
className={`glass-card h-100 p-4 p-lg-5 text-white d-flex flex-column gap-3 ${accentClass} ${className}`}
aria-labelledby={`feature-${title.replace(/\W+/g, "-").toLowerCase()}`}
>
<div
className="d-flex align-items-center justify-content-center rounded-circle bg-white/10"
style={{ width: 64, height: 64 }}
>
<span className="fs-2" role="img" aria-label={title}>
{icon}
</span>
</div>


<h3 id={`feature-${title.replace(/\W+/g, "-").toLowerCase()}`} className="h4 fw-semibold mb-0">
{title}
</h3>


<p className="mb-0 text-white/70">{description}</p>
</article>
);
};


export default React.memo(FeatureCard);