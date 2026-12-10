/* =============================================================================
   DESIGN
   Edit these values to change type, color, spacing, and position.
   Country colors, year-band colors, tooltips, and country-section layout
   live in style.css.

   COVER and GRID are separate. SCROLL only moves from one to the other,
   then on into the timeline. Giving both screens the same numbers keeps
   the current appearance.
   ============================================================================= */

const DESIGN = {

    /* ------------------------------------------------------------------
       STAGE
       The intro is drawn for this 16-inch MacBook Pro, then the whole
       picture scales to fit the browser. 3472×2266 hardware pixels at 2×.
       ------------------------------------------------------------------ */
    stage: {
        width: 1736,
        height: 1133
    },

    /* ------------------------------------------------------------------
       COVER
       First screen: circles on a ring, title and description centered.
       ------------------------------------------------------------------ */
    cover: {
        columns: 13,
        rows: 5,
        /* Ring width as a fraction of the timeline width, and row gap as a
           fraction of the viewport height. */
        widthRatio: 0.88,
        stepYRatio: 0.14,
        /* Extra horizontal opening in the middle, so the text is not tight against the circles. */
        centerGap: 60,
        /* Top row is kept. Other rows drop columns from centerColumnStart
           through centerColumnEnd, which leaves the side clusters. */
        centerColumnStart: 4,
        centerColumnEnd: 8,

        /* Keep the same number of lines as grid.titles. */
        titles: [
            { text: "Visualisation of the", size: 18, color: "#333333", weight: "bold" },
            { text: "Istanbul Archaeological Museums’ Archives", size: 18, color: "#333333", weight: "bold" },
            { text: "Timeline", size: 15, color: "#333333", weight: "normal" }
        ],
        /* Title block sits this far above the vertical center. */
        titleCenterOffset: 110,
        titleLineSpacing: 25,

        /* Second paragraph is set smaller than the first. */
        paragraphs: [
            {
                size: 13,
                lineSpacing: 15,
                color: "#666666",
                text: "This timeline presents data retrieved from the Istanbul Archaeological Museums Archives, made accessible to the public by the Presidency of the Republic of Türkiye Directorate of State Archives. Documents are listed in the Depository of Ottoman State Archives, under the catalogue Müze-i Hümayun Evrakı (MÜZ. ARK). The aim is to create an interactive timeline showing archaeological activities carried out by various nations in Ottoman territories during the late 19th and early 20th centuries."
            },
            {
                size: 9,
                lineSpacing: 13,
                color: "#666666",
                text: "This scientific research project is supported by Istanbul Technical University. MGA-2025-46574 (Osmanlı Arkeoloji Tarihine Bütünsel Bir Bakış)\nResearch & Indexing: Nilay Özlü Karaca (nilay.ozlu@itu.edu.tr) & Eda Nur Dalgıç (edanurdalgic@gmail.com) / Visualization & Interface Design: Nergis Aşar (nergis.asar@itu.edu.tr) / Transliteration: Nilay Özlü, İsmail Keskin (ismail.keskin@gmail.com) & Anıl Göç (history.anilgoc@gmail.com)"
            }
        ],
        descriptionCenterOffset: -24,
        paragraphGap: 14,

        scrollHint: {
            text: "Scroll to explore",
            size: 16,
            color: "#333333",
            weight: "bold",
            bottom: 65
        },
        arrow: {
            text: "↓",
            size: 20,
            color: "#333333",
            weight: "normal",
            bottom: 40
        }
    },

    /* ------------------------------------------------------------------
       INTERACTIVE GRID
       Second screen: hover a wedge to highlight one country's projects.
       Title y positions are where the cover title comes to rest.
       ------------------------------------------------------------------ */
    grid: {
        columns: 9,
        rows: 5,
        widthRatio: 0.65,
        verticalInset: 230,
        cellHeightAdjust: 8,
        offsetYAdjust: 4,
        radiusMax: 16,
        radiusCellRatio: 0.32,
        labelGap: 12,
        labelSize: 9,
        mirroredIntroOrders: [5, 13, 27, 28],

        /* Same lines as cover.titles, in the same order. */
        titles: [
            { text: "Visualisation of the", y: 40, size: 22, color: "#333333", weight: "bold" },
            { text: "Istanbul Archaeological Museums’ Archives", y: 65, size: 22, color: "#333333", weight: "bold" },
            { text: "Timeline", y: 90, size: 16, color: "#333333", weight: "normal" }
        ],

        summary: {
            y: 115,
            size: 12,
            color: "#666666",
            text: "Each circle represents an archaeological excavation project."
        },
        hoverHint: {
            text: "Hover over a circle to explore excavations by country.",
            size: 13,
            color: "#666666",
            bottom: 95
        },
        scrollHint: {
            text: "Scroll to explore the projects through time",
            size: 16,
            color: "#333333",
            weight: "bold",
            bottom: 65
        },
        arrow: {
            text: "↓",
            size: 20,
            color: "#333333",
            weight: "normal",
            bottom: 40
        },
        timelineHint: {
            text: "Click on the names of the excavation sites to explore them.",
            size: 13,
            color: "#666666",
            bottom: 40
        }
    },

    /* ------------------------------------------------------------------
       SCROLL
       rawProgress runs from 0 to 1 across the sticky scroll.
       Cover becomes the grid over the first coverPortion.
       The grid holds until moveStart.
       Circles then travel for moveSpan of the remaining progress,
       and the timeline draws for drawSpan after that.
       ------------------------------------------------------------------ */
    scroll: {
        coverPortion: 0.25,
        moveStart: 0.5,
        moveSpan: 0.4,
        drawSpan: 0.4
    },

    /* ------------------------------------------------------------------
       OVERVIEW TIMELINE
       ------------------------------------------------------------------ */
    timeline: {
        width: 1000,
        margin: { top: 40, right: 40, bottom: 40, left: 120 },
        /* Row packing uses this fraction of the viewport height. */
        heightRatio: 0.75,
        countryPadding: 0,
        countryGap: 8,
        bottomExtra: 35,
        /* Decade labels sit this far above the bottom of the plot. */
        axisLift: 25,
        countryLabelGap: 15,
        projectLabelOffset: 8,
        projectLabelSize: 5,
        pointRadius: 1.5,
        pointStrokeWidth: 1,
        lineStrokeWidth: 1,
        connectorStrokeWidth: 1,
        connectorDash: "4 3",
        gridStroke: "#999999",
        gridStrokeWidth: 1.2
    },

    /* ------------------------------------------------------------------
       COUNTRY SECTIONS
       ------------------------------------------------------------------ */
    detail: {
        rowHeight: 22,
        top: 20,
        bottom: 40,
        axisOffset: 32,
        pointRadius: 2.5,
        pointStrokeWidth: 1,
        lineStrokeWidth: 1.5,
        labelOffset: 8,
        labelSize: 11,
        yearGridStrokeWidth: 0.4,
        yearGridOpacity: 0.2,
        decadeGridStrokeWidth: 1.2,
        connectorStrokeWidth: 1,
        connectorDash: "4 3",
        instruction: "Click on the names of the excavation sites to explore them."
    },

    /* ------------------------------------------------------------------
       HISTORICAL EVENTS
       layoutSeed and layoutAttempts choose which label arrangement wins.
       Changing them moves the event labels.
       ------------------------------------------------------------------ */
    historical: {
        fontSize: 6,
        lineHeight: 7.5,
        eventGap: 3,
        textGap: 4,
        boxGap: 3,
        maxChars: 24,
        labelColor: "#555555",
        lineColor: "#aaaaaa",
        lineWidth: 0.5,
        connectorTop: 10,
        textTopGap: 12,
        trackGap: 6,
        trackClearance: 2,
        edgePadding: 5,
        maskPadding: 3,
        layoutAttempts: 1500,
        layoutSeed: 42
    },

    /* Distance kept between the tooltip and the viewport edge. */
    tooltipEdge: 8
};


/* =============================================================================
   SHARED HELPERS
   ============================================================================= */

const DATA_FILES = {
    projects: "projects.csv",
    dates: "importantdates.csv"
};

function loadTable(text) {
    const header = text.split(/\r?\n/)[0];
    const delimiter = header.includes(";") ? ";" : ",";
    return d3.dsvFormat(delimiter).parse(text);
}

/* Ongoing segments run through the current year. */
function segmentEndYear(row, currentYear) {
    return row.End_Year.trim() === ""
        ? currentYear + 1
        : Number(row.End_Year) + 1;
}

function projectPoints(rows, currentYear) {
    return rows.flatMap(segment => [
        {
            year: Number(segment.Start_Year),
            y: segment.y,
            filled: segment.Start_Status === "initial"
        },
        {
            year: segmentEndYear(segment, currentYear),
            y: segment.y,
            filled: segment.End_Status === "completed"
        }
    ]);
}

function centerDecadeTickLabels(axisGroup, scale, maxYear) {
    axisGroup.selectAll(".tick text").attr("x", year =>
        (scale(Math.min(year + 10, maxYear + 1)) - scale(year)) / 2
    );
}

function drawDecadeAxis(container, scale, years, y, maxYear, extraClass) {
    const axis = container.append("g")
        .attr("class", extraClass ? "time-axis " + extraClass : "time-axis")
        .attr("transform", `translate(0, ${y})`)
        .call(
            d3.axisBottom(scale)
                .tickValues(years)
                .tickFormat(year => `${year}s`)
        );

    centerDecadeTickLabels(axis, scale, maxYear);
    return axis;
}

function drawProjectLines(container, rows, scale, strokeWidth, currentYear) {
    return container.selectAll(".project-line")
        .data(rows)
        .join("line")
        .attr("class", "project-line")
        .attr("x1", d => scale(Number(d.Start_Year)))
        .attr("x2", d => scale(segmentEndYear(d, currentYear)))
        .attr("y1", d => d.y)
        .attr("y2", d => d.y)
        .attr("stroke-width", strokeWidth);
}

function drawProjectPoints(container, points, scale, radius, strokeWidth) {
    return container.selectAll(".project-point")
        .data(points)
        .join("circle")
        .attr("class", "project-point")
        .attr("cx", d => scale(d.year))
        .attr("cy", d => d.y)
        .attr("r", radius)
        .attr("stroke-width", strokeWidth)
        .attr("data-filled", d => d.filled);
}

/* Dashed link from a paused segment to the resumed one. */
function pausedConnectors(segmentRows) {
    return Array.from(
        d3.group(segmentRows, d => d.Project_ID).values()
    ).flatMap(segments => {
        const sortedSegments = [...segments].sort(
            (a, b) => Number(a.Start_Year) - Number(b.Start_Year)
        );
        const connectors = [];

        for (let i = 0; i < sortedSegments.length - 1; i++) {
            const currentSegment = sortedSegments[i];
            const nextSegment = sortedSegments[i + 1];

            if (
                currentSegment.End_Status === "paused" &&
                nextSegment.Start_Status === "resumed"
            ) {
                connectors.push({
                    x1Year: Number(currentSegment.End_Year) + 1,
                    x2Year: Number(nextSegment.Start_Year),
                    y: currentSegment.y,
                    y2: nextSegment.y
                });
            }
        }

        return connectors;
    });
}

function addCenteredText(parent, content, y, size, color, weight) {
    return parent.append("text")
        .attr("x", DESIGN.timeline.width / 2)
        .attr("y", y)
        .attr("text-anchor", "middle")
        .attr("font-size", size)
        .attr("font-weight", weight)
        .attr("fill", color)
        .text(content);
}

function wrapByWords(content, maxChars) {
    const lines = [];
    let line = "";

    content.split(/\s+/).forEach(word => {
        if ((line + " " + word).trim().length > maxChars && line) {
            lines.push(line);
            line = word;
        } else {
            line = (line + " " + word).trim();
        }
    });

    if (line) lines.push(line);
    return lines;
}

/* Cover ring. Same mask as before: full top row, side columns below it. */
function coverCirclePositions(viewportHeight) {
    const width = DESIGN.timeline.width;
    const cover = DESIGN.cover;
    const stepX = width * cover.widthRatio / (cover.columns - 1);
    const stepY = viewportHeight * cover.stepYRatio;
    const offsetX = (width - (cover.columns - 1) * stepX) / 2;
    const offsetY = (viewportHeight - (cover.rows - 1) * stepY) / 2;
    const gap = cover.centerGap;
    const positions = [];

    function xForColumn(col) {
        if (col < cover.centerColumnStart) {
            return offsetX + col * stepX - gap / 2;
        }

        if (col > cover.centerColumnEnd) {
            return offsetX + col * stepX + gap / 2;
        }

        const left = offsetX + (cover.centerColumnStart - 1) * stepX - gap / 2;
        const right = offsetX + (cover.centerColumnEnd + 1) * stepX + gap / 2;
        const steps = cover.centerColumnEnd - cover.centerColumnStart + 2;

        return left + ((col - (cover.centerColumnStart - 1)) / steps) * (right - left);
    }

    for (let row = 0; row < cover.rows; row++) {
        for (let col = 0; col < cover.columns; col++) {
            const inCenter = col >= cover.centerColumnStart && col <= cover.centerColumnEnd;

            if (row === 0 || !inCenter) {
                positions.push({
                    x: xForColumn(col),
                    y: offsetY + row * stepY
                });
            }
        }
    }

    return positions;
}

function gridMetrics(viewportHeight) {
    const width = DESIGN.timeline.width;
    const grid = DESIGN.grid;
    const cellWidth = width * grid.widthRatio / grid.columns;
    const cellHeight = (viewportHeight - grid.verticalInset) / grid.rows - grid.cellHeightAdjust;
    const offsetX = (width - grid.columns * cellWidth) / 2;
    const offsetY = (viewportHeight - grid.rows * cellHeight) / 2 - grid.offsetYAdjust;
    const radius = Math.min(
        grid.radiusMax,
        cellWidth * grid.radiusCellRatio,
        cellHeight * grid.radiusCellRatio
    );

    return { cellWidth, cellHeight, offsetX, offsetY, radius };
}

function gridPosition(index, metrics) {
    const columns = DESIGN.grid.columns;

    return {
        x: metrics.offsetX + (index % columns + 0.5) * metrics.cellWidth,
        y: metrics.offsetY + (Math.floor(index / columns) + 0.5) * metrics.cellHeight
    };
}


/* =============================================================================
   LOAD AND DRAW
   ============================================================================= */

d3.text(DATA_FILES.projects)
    .then(async function (text) {

        /* ----------------------------------------------------------------
           DATA
           projects.csv columns stay as they are. ";" or "," is detected
           from the header.
           ---------------------------------------------------------------- */
        const data = loadTable(text);
        const currentYear = new Date().getFullYear();

        document.getElementById("status").textContent =
            "Data loaded successfully: " + data.length + " records.";

        const minYear = Math.floor(
            d3.min(data, d => Number(d.Start_Year)) / 10
        ) * 10;

        const maxYear = d3.max(data, d =>
            d.End_Year.trim() === ""
                ? currentYear
                : Number(d.End_Year)
        );

        const groupedData = d3.group(
            data,
            d => d.Country,
            d => d.Project_ID
        );


        /* ----------------------------------------------------------------
           OVERVIEW LAYOUT
           ---------------------------------------------------------------- */
        const timeline = DESIGN.timeline;
        const width = timeline.width;
        const margin = timeline.margin;
        const countryPadding = timeline.countryPadding;
        const countryGap = timeline.countryGap;

        const stage = DESIGN.stage;
        const screenWidth = stage.width;
        const screenHeight = stage.height * timeline.heightRatio;
        const targetHeight = width * screenHeight / screenWidth;
        const countryCount = groupedData.size;
        const projectCount = d3.sum(groupedData.values(), projects => projects.size);

        const fixedHeight =
            margin.top + timeline.bottomExtra + margin.bottom
            + countryCount * countryPadding * 2
            + (countryCount - 1) * countryGap;

        const rowHeight = Math.max(1, (targetHeight - fixedHeight) / projectCount);

        const countryBlocks = [];
        const projectRows = [];
        let currentY = margin.top;

        groupedData.forEach((projects, country) => {
            const blockHeight = projects.size * rowHeight + countryPadding * 2;

            countryBlocks.push({
                country: country,
                y: currentY,
                height: blockHeight
            });

            projects.forEach((segments, projectID) => {
                projectRows.push({
                    country: country,
                    projectID: projectID,
                    segments: segments,
                    y: currentY + countryPadding + rowHeight / 2
                });
                currentY += rowHeight;
            });

            currentY += countryPadding * 2 + countryGap;
        });

        const timelineHeight = currentY - countryGap + margin.bottom + timeline.bottomExtra;

        const xScale = d3.scaleLinear()
            .domain([minYear, maxYear + 1])
            .range([margin.left, width - margin.right]);

        const decadeYears = d3.range(minYear, maxYear + 1, 10);

        const svg = d3.select("#timeline")
            .append("svg")
            .attr("preserveAspectRatio", "xMidYMid meet");


        /* ----------------------------------------------------------------
           OVERVIEW MARKS
           Year bands, decade grid, country labels, duration lines, points.
           Stroke and fill colors come from style.css.
           ---------------------------------------------------------------- */
        const plotBottom = timelineHeight - margin.bottom;

        drawDecadeAxis(
            svg,
            xScale,
            decadeYears,
            plotBottom - timeline.axisLift,
            maxYear
        );

        svg.selectAll(".country-label")
            .data(countryBlocks)
            .join("text")
            .attr("class", "country-label")
            .attr("data-country", d => d.country)
            .attr("x", margin.left - timeline.countryLabelGap)
            .attr("y", d => d.y + d.height / 2)
            .attr("text-anchor", "end")
            .attr("dominant-baseline", "middle")
            .text(d => d.country);

        const segmentRows = projectRows.flatMap(project =>
            project.segments.map(segment => ({
                ...segment,
                y: project.y
            }))
        );

        const segmentConnectors = pausedConnectors(segmentRows);

        svg.selectAll(".segment-connector")
            .data(segmentConnectors)
            .join("path")
            .attr("class", "segment-connector")
            .attr("d", d => {
                const x1 = xScale(d.x1Year);
                const x2 = xScale(d.x2Year);
                const midX = (x1 + x2) / 2;

                return `M ${x1},${d.y} H ${midX} V ${d.y2} H ${x2}`;
            })
            .attr("fill", "none")
            .attr("stroke-width", timeline.connectorStrokeWidth)
            .attr("stroke-dasharray", timeline.connectorDash);

        drawProjectLines(svg, segmentRows, xScale, timeline.lineStrokeWidth, currentYear);

        const points = projectPoints(segmentRows, currentYear);
        drawProjectPoints(
            svg,
            points,
            xScale,
            timeline.pointRadius,
            timeline.pointStrokeWidth
        );

        svg.selectAll(".project-label")
            .data(segmentRows.filter(d => d.Start_Status === "initial"))
            .join("text")
            .attr("class", "project-label")
            .attr("x", d => xScale(Number(d.Start_Year)) - timeline.projectLabelOffset)
            .attr("y", d => d.y)
            .attr("text-anchor", "end")
            .attr("dominant-baseline", "middle")
            .attr("font-size", timeline.projectLabelSize)
            .text(d => d.Project_Name);

        svg.insert("g", ".country-label")
            .attr("class", "time-grid")
            .selectAll("line")
            .data(decadeYears)
            .join("line")
            .attr("x1", d => xScale(d))
            .attr("x2", d => xScale(d))
            .attr("y1", margin.top)
            .attr("y2", plotBottom)
            .attr("stroke", timeline.gridStroke)
            .attr("stroke-width", timeline.gridStrokeWidth);

        const yearBands = countryBlocks.flatMap(block =>
            d3.range(minYear, maxYear + 1).map(year => ({
                year: year,
                y: block.y,
                height: block.height
            }))
        );

        svg.insert("g", ".time-grid")
            .attr("class", "year-bands")
            .selectAll("rect")
            .data(yearBands)
            .join("rect")
            .attr("class", d => d.year % 2 === 0 ? "year-band-even" : "year-band-odd")
            .attr("x", d => xScale(d.year))
            .attr("y", d => d.y)
            .attr("width", d => xScale(d.year + 1) - xScale(d.year))
            .attr("height", d => d.height);

        const countryByY = new Map(
            projectRows.map(project => [project.y, project.country])
        );

        svg.selectAll(".project-line, .segment-connector, .project-point, .project-label")
            .attr("data-country", d => countryByY.get(d.y));


        /* ----------------------------------------------------------------
           TOOLTIP
           Overview labels open it directly. Country-section labels reuse
           the same text, positioned on the label that was clicked.
           ---------------------------------------------------------------- */
        const tooltip = d3.select("body")
            .append("div")
            .attr("class", "project-tooltip");

        const tooltipDates = tooltip.append("div")
            .attr("class", "tooltip-dates");

        const tooltipDescription = tooltip.append("div")
            .attr("class", "tooltip-description");

        const segmentsByProject = d3.group(segmentRows, d => d.Project_ID);
        const edge = DESIGN.tooltipEdge;

        function openProjectTooltip(event, d) {
            event.stopPropagation();

            tooltip.classed(
                "country-tooltip",
                Boolean(this.closest(".country-section"))
            );

            const project = projectRows.find(p => p.y === d.y);
            const segments = [...segmentsByProject.get(project.projectID)]
                .sort((a, b) => Number(a.Start_Year) - Number(b.Start_Year));

            const description = segments.find(
                s => s.Description && s.Description.trim()
            );

            tooltipDescription.text(
                description?.Description || "No description available."
            );

            tooltipDates.text(
                segments.map(s =>
                    `${s.Start_Year}\u2060–\u2060${s.End_Year.trim() || "ongoing"}`
                ).join("\u00A0/ ")
            );

            const countryColor = getComputedStyle(this)
                .getPropertyValue("--country-color").trim();

            tooltip
                .style("--tooltip-color", countryColor || "#333333")
                .style("display", "block");

            const pointBox = this.getBoundingClientRect();
            const tooltipBox = tooltip.node().getBoundingClientRect();

            const left = Math.max(edge, Math.min(
                pointBox.left + pointBox.width / 2 - tooltipBox.width / 2,
                window.innerWidth - tooltipBox.width - edge
            ));

            const top = pointBox.top - tooltipBox.height - edge;

            tooltip
                .style("left", `${left}px`)
                .style("top", `${top >= edge ? top : pointBox.bottom + edge}px`);
        }

        svg.selectAll(".project-label")
            .style("cursor", "pointer")
            .on("click", openProjectTooltip);

        document.addEventListener("click", function () {
            tooltip.style("display", "none");
        });

        window.addEventListener("scroll", function () {
            tooltip.style("display", "none");
        });


        /* ----------------------------------------------------------------
           COUNTRY SECTIONS
           ---------------------------------------------------------------- */
        const detail = DESIGN.detail;

        const countrySections = d3.select("#country-timelines")
            .selectAll("section")
            .data(Array.from(groupedData.keys()))
            .join("section")
            .attr("class", "country-section")
            .attr("data-country", d => d);

        countrySections.append("h2")
            .text(d => d);

        countrySections.append("div")
            .attr("class", "country-timeline");

        countrySections.each(function (country) {
            const countryProjects = groupedData.get(country);
            const detailHeight = detail.top + countryProjects.size * detail.rowHeight + detail.bottom;
            const detailXScale = xScale.copy();

            const detailSvg = d3.select(this)
                .select(".country-timeline")
                .append("svg")
                .attr("viewBox", `0 0 ${width} ${detailHeight}`)
                .attr("width", "100%");

            const detailRows = Array.from(countryProjects.values())
                .flatMap((segments, i) =>
                    segments.map(segment => ({
                        ...segment,
                        y: detail.top + (i + 0.5) * detail.rowHeight
                    }))
                );

            drawProjectLines(
                detailSvg,
                detailRows,
                detailXScale,
                detail.lineStrokeWidth,
                currentYear
            );

            drawProjectPoints(
                detailSvg,
                projectPoints(detailRows, currentYear),
                detailXScale,
                detail.pointRadius,
                detail.pointStrokeWidth
            );

            detailSvg.selectAll(".project-label")
                .data(
                    Array.from(
                        d3.group(detailRows, d => d.Project_ID).values(),
                        segments => d3.least(segments, d => Number(d.Start_Year))
                    )
                )
                .join("text")
                .attr("class", "project-label")
                .attr("data-status", d => d.Start_Status)
                .attr("x", d => detailXScale(Number(d.Start_Year)) - detail.labelOffset)
                .attr("y", d => d.y)
                .attr("text-anchor", "end")
                .attr("dominant-baseline", "middle")
                .attr("font-size", detail.labelSize)
                .text(d => d.Project_Name);

            detailSvg.selectAll(".project-label")
                .style("cursor", "pointer")
                .on("click", function (event, d) {
                    const overviewLabel = svg.selectAll(".project-label")
                        .filter(p => p.Project_ID === d.Project_ID);

                    if (!overviewLabel.empty()) {
                        openProjectTooltip.call(this, event, overviewLabel.datum());
                    }
                });

            d3.select(this)
                .append("p")
                .attr("class", "country-instruction")
                .text(detail.instruction);

            detailSvg.insert("g", ".project-line")
                .attr("class", "detail-year-grid")
                .selectAll("line")
                .data(d3.range(minYear, maxYear + 2))
                .join("line")
                .attr("x1", d => detailXScale(d))
                .attr("x2", d => detailXScale(d))
                .attr("y1", detail.top)
                .attr("y2", detailHeight - detail.bottom)
                .attr("stroke", "var(--country-color)")
                .attr("stroke-width", detail.yearGridStrokeWidth)
                .attr("stroke-opacity", detail.yearGridOpacity);

            const detailYByOverviewY = new Map(
                projectRows
                    .filter(p => p.country === country)
                    .map((p, i) => [
                        p.y,
                        detail.top + (i + 0.5) * detail.rowHeight
                    ])
            );

            const detailConnectors = segmentConnectors.filter(d =>
                d.y === d.y2 && detailYByOverviewY.has(d.y)
            );

            detailSvg.insert("g", ".project-line")
                .selectAll("line")
                .data(detailConnectors)
                .join("line")
                .attr("class", "segment-connector")
                .attr("x1", d => detailXScale(d.x1Year))
                .attr("x2", d => detailXScale(d.x2Year))
                .attr("y1", d => detailYByOverviewY.get(d.y))
                .attr("y2", d => detailYByOverviewY.get(d.y))
                .attr("stroke-width", detail.connectorStrokeWidth)
                .attr("stroke-dasharray", detail.connectorDash);

            detailSvg.insert("g", ".project-line")
                .attr("class", "detail-time-grid")
                .selectAll("line")
                .data(decadeYears)
                .join("line")
                .attr("x1", d => detailXScale(d))
                .attr("x2", d => detailXScale(d))
                .attr("y1", detail.top)
                .attr("y2", detailHeight - detail.bottom)
                .attr("stroke-width", detail.decadeGridStrokeWidth);

            drawDecadeAxis(
                detailSvg,
                detailXScale,
                decadeYears,
                detailHeight - detail.axisOffset,
                maxYear,
                "detail-time-axis"
            );
        });


        /* ----------------------------------------------------------------
           COVER AND INTERACTIVE GRID
           Circles are drawn on the grid, then the scroll handler places
           them on the cover until the reader scrolls.
           ---------------------------------------------------------------- */
        const introProjects = Array.from(
            d3.group(segmentRows, d => d.Project_ID),
            ([id, segments]) => {
                const sorted = [...segments].sort(
                    (a, b) => Number(a.Start_Year) - Number(b.Start_Year)
                );

                return {
                    id: id,
                    countries: [...new Set(sorted.map(d => d.Country))],
                    firstSegment: sorted[0],
                    introOrder: Number(sorted[0].Intro_Order),
                    mirrored: DESIGN.grid.mirroredIntroOrders.includes(
                        Number(sorted[0].Intro_Order)
                    )
                };
            }
        );

        introProjects.sort((a, b) => a.introOrder - b.introOrder);

        const fittedScale = Math.min(
            stage.width / width,
            (stage.height * timeline.heightRatio) / timelineHeight
        );
        const introViewportHeight = Math.max(
            timelineHeight,
            stage.height / fittedScale
        );

        svg.attr("viewBox", `0 0 ${width} ${introViewportHeight}`);

        const metrics = gridMetrics(introViewportHeight);
        const coverPositions = coverCirclePositions(introViewportHeight);
        const introRadius = metrics.radius;

        const overviewElements = svg.selectAll(function () {
            return Array.from(this.children);
        });

        overviewElements
            .style("opacity", 0)
            .style("pointer-events", "none");

        const introLayer = svg.append("g")
            .attr("class", "intro-layer");

        const introCircles = introLayer.selectAll("g")
            .data(introProjects)
            .join("g")
            .attr("transform", (d, i) => {
                const grid = gridPosition(i, metrics);
                return `translate(${grid.x}, ${grid.y})`;
            });

        const introPie = d3.pie()
            .sort(null)
            .value(() => 1);

        const introArc = d3.arc()
            .innerRadius(0)
            .outerRadius(introRadius);

        introCircles.selectAll("path")
            .data(d => introPie(
                d.mirrored ? [...d.countries].reverse() : d.countries
            ))
            .join("path")
            .attr("data-country", d => d.data)
            .attr("d", introArc)
            .style("fill", "var(--country-color, #333333)");

        introCircles.selectAll(".intro-hover-zone")
            .data(function () {
                return d3.select(this).selectAll("path").data();
            })
            .join(enter => enter.insert("rect", "path"))
            .attr("class", "intro-hover-zone")
            .attr("data-country", d => d.data)
            .attr("x", d =>
                d.endAngle - d.startAngle > Math.PI
                    ? -metrics.cellWidth / 2
                    : d.startAngle === 0 ? 0 : -metrics.cellWidth / 2
            )
            .attr("y", -metrics.cellHeight / 2)
            .attr("width", d =>
                d.endAngle - d.startAngle > Math.PI
                    ? metrics.cellWidth
                    : metrics.cellWidth / 2
            )
            .attr("height", metrics.cellHeight)
            .attr("fill", "transparent");

        const introLabels = introCircles.append("text")
            .attr("y", introRadius + DESIGN.grid.labelGap)
            .attr("text-anchor", "middle")
            .attr("font-size", DESIGN.grid.labelSize)
            .style("pointer-events", "none")
            .style("opacity", 0)
            .text(d => d.firstSegment.Project_Name);

        const introCopy = introLayer.append("g")
            .style("pointer-events", "none");

        DESIGN.grid.titles.forEach(title => {
            addCenteredText(
                introCopy,
                title.text,
                title.y,
                title.size,
                title.color,
                title.weight
            );
        });

        const hoverHint = addCenteredText(
            introCopy,
            DESIGN.grid.hoverHint.text,
            introViewportHeight - DESIGN.grid.hoverHint.bottom,
            DESIGN.grid.hoverHint.size,
            DESIGN.grid.hoverHint.color,
            "normal"
        );

        const scrollHint = addCenteredText(
            introCopy,
            DESIGN.grid.scrollHint.text,
            introViewportHeight - DESIGN.grid.scrollHint.bottom,
            DESIGN.grid.scrollHint.size,
            DESIGN.grid.scrollHint.color,
            DESIGN.grid.scrollHint.weight
        );

        const arrow = addCenteredText(
            introCopy,
            DESIGN.grid.arrow.text,
            introViewportHeight - DESIGN.grid.arrow.bottom,
            DESIGN.grid.arrow.size,
            DESIGN.grid.arrow.color,
            DESIGN.grid.arrow.weight
        );

        const coverTitleLines = introCopy.selectAll("text")
            .filter((d, i) => i < DESIGN.cover.titles.length);

        const coverDescription = introCopy.append("g")
            .style("pointer-events", "none");

        const coverStepX = width * DESIGN.cover.widthRatio / (DESIGN.cover.columns - 1);
        const coverHoleWidth = (
            DESIGN.cover.centerColumnEnd - DESIGN.cover.centerColumnStart + 2
        ) * coverStepX - introRadius * 2 - 72;

        function wrapToWidth(text, maxWidth, fontSize) {
            const probe = coverDescription.append("text")
                .attr("font-size", fontSize)
                .attr("visibility", "hidden");
            const lines = [];
            let line = "";

            text.split(/\s+/).forEach(word => {
                const trial = line ? line + " " + word : word;
                probe.text(trial);

                if (probe.node().getComputedTextLength() > maxWidth && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = trial;
                }
            });

            if (line) lines.push(line);
            probe.remove();
            return lines;
        }

        const coverLines = [];

        DESIGN.cover.paragraphs.forEach((paragraph, paragraphIndex) => {
            paragraph.text.split("\n").forEach(block => {
                const wrapped = wrapToWidth(block.trim(), coverHoleWidth, paragraph.size);

                wrapped.forEach((line, lineIndex) => {
                    coverLines.push({
                        text: line,
                        size: paragraph.size,
                        color: paragraph.color,
                        spacing: paragraph.lineSpacing,
                        gapBefore: paragraphIndex > 0 && lineIndex === 0 && coverLines.length > 0
                            && coverLines[coverLines.length - 1].size !== paragraph.size
                    });
                });
            });
        });

        let descriptionY = introViewportHeight / 2 + DESIGN.cover.descriptionCenterOffset;

        coverLines.forEach((line, index) => {
            if (index > 0) {
                descriptionY += coverLines[index - 1].spacing
                    + (line.gapBefore ? DESIGN.cover.paragraphGap : 0);
            }
            line.y = descriptionY;
        });

        const descriptionLimit = introViewportHeight - DESIGN.cover.scrollHint.bottom - 24;
        const descriptionOverflow = coverLines.length
            ? coverLines[coverLines.length - 1].y - descriptionLimit
            : 0;

        if (descriptionOverflow > 0) {
            coverLines.forEach(line => {
                line.y -= descriptionOverflow;
            });
        }

        coverDescription.selectAll("text")
            .data(coverLines)
            .join("text")
            .attr("x", width / 2)
            .attr("y", d => d.y)
            .attr("text-anchor", "middle")
            .attr("font-size", d => d.size)
            .attr("fill", d => d.color)
            .text(d => d.text);

        const introSummary = introLayer.append("text")
            .attr("x", width / 2)
            .attr("y", DESIGN.grid.summary.y)
            .attr("text-anchor", "middle")
            .attr("font-size", DESIGN.grid.summary.size)
            .style("pointer-events", "none")
            .style("fill", DESIGN.grid.summary.color)
            .text(DESIGN.grid.summary.text);

        function resetIntroHover() {
            introCircles.style("opacity", 1);
            introCircles.selectAll("path").style("opacity", 1);
            introLabels.style("opacity", 0);

            introSummary
                .style("fill", DESIGN.grid.summary.color)
                .style("opacity", 1)
                .text(DESIGN.grid.summary.text);
        }

        introCircles.selectAll("path, .intro-hover-zone")
            .style("cursor", "pointer")
            .on("mouseenter", function (event, d) {
                const country = d.data;
                const color = getComputedStyle(this)
                    .getPropertyValue("--country-color").trim();

                const relatedProjects = introProjects.filter(p =>
                    p.countries.includes(country)
                );
                const total = relatedProjects.length;
                const countryName = country === "United States"
                    ? "the United States"
                    : country === "Italia" ? "Italy" : country;
                const hoveredProject = d3.select(this.parentNode).datum();
                const siteWord = total === 1 ? "Site" : "Sites";

                let summaryText;

                if (["Germany & Sweden", "Britain & Germany"].includes(country)) {
                    summaryText =
                        `Site excavated by ${countryName.replace(" & ", " and ")} together`;
                } else if (hoveredProject.countries.length > 1) {
                    summaryText =
                        `${countryName === "the United States" ? "The United States" : countryName} is one of the countries that excavated this site.`;
                } else {
                    summaryText = `${siteWord} excavated by ${countryName}`;
                }

                introCircles.style("opacity", 1);
                introCircles.selectAll("path")
                    .style("opacity", p => p.data === country ? 1 : 0.15);

                introLabels
                    .style("fill", color)
                    .style("opacity", p => p.countries.includes(country) ? 1 : 0);

                introSummary
                    .style("fill", color)
                    .style("opacity", 1)
                    .text(summaryText);
            });

        introLayer.on("mouseleave", function () {
            if (introLayer.style("pointer-events") !== "none") {
                resetIntroHover();
            }
        });


        /* ----------------------------------------------------------------
           SCROLL TRANSITION
           1. Cover moves into the grid.
           2. The grid holds so hover still works.
           3. Circles travel to their project positions.
           4. Duration lines draw from left to right.
           ---------------------------------------------------------------- */
        const introScroll = document.getElementById("intro-scroll");
        const introSticky = document.getElementById("intro-sticky");
        const pointRadius = Number(svg.select(".project-point").attr("r"));
        const phases = DESIGN.scroll;

        const revealRect = svg.append("defs")
            .append("clipPath")
            .attr("id", "timeline-reveal")
            .append("rect")
            .attr("x", margin.left)
            .attr("y", 0)
            .attr("width", 0)
            .attr("height", timelineHeight);

        const timelineInstruction = addCenteredText(
            svg,
            DESIGN.grid.timelineHint.text,
            introViewportHeight - DESIGN.grid.timelineHint.bottom,
            DESIGN.grid.timelineHint.size,
            DESIGN.grid.timelineHint.color,
            "normal"
        )
            .style("pointer-events", "none")
            .style("opacity", 0);

        function applyScreenText(coverProgress) {
            const onGrid = coverProgress === 1;
            const scrollStyle = onGrid ? DESIGN.grid.scrollHint : DESIGN.cover.scrollHint;
            const arrowStyle = onGrid ? DESIGN.grid.arrow : DESIGN.cover.arrow;

            coverTitleLines.each(function (d, i) {
                const from = DESIGN.cover.titles[i];
                const to = DESIGN.grid.titles[i];
                const coverY = introViewportHeight / 2
                    - DESIGN.cover.titleCenterOffset
                    + i * DESIGN.cover.titleLineSpacing;

                d3.select(this)
                    .text(onGrid ? to.text : from.text)
                    .attr("y", d3.interpolateNumber(coverY, to.y)(coverProgress))
                    .attr("font-size", d3.interpolateNumber(from.size, to.size)(coverProgress))
                    .attr("fill", from.color === to.color
                        ? from.color
                        : d3.interpolateRgb(from.color, to.color)(coverProgress))
                    .attr("font-weight", onGrid ? to.weight : from.weight);
            });

            scrollHint
                .text(scrollStyle.text)
                .attr("y", introViewportHeight - scrollStyle.bottom)
                .attr("font-size", scrollStyle.size)
                .attr("fill", scrollStyle.color)
                .attr("font-weight", scrollStyle.weight);

            arrow
                .text(arrowStyle.text)
                .attr("y", introViewportHeight - arrowStyle.bottom)
                .attr("font-size", arrowStyle.size)
                .attr("fill", arrowStyle.color)
                .attr("font-weight", arrowStyle.weight);

            hoverHint.style("opacity", onGrid ? 1 : 0);
        }

        function updateIntro() {
            const scrollDistance = introScroll.offsetHeight - introSticky.offsetHeight;
            const rawProgress = Math.max(0, Math.min(
                1,
                -introScroll.getBoundingClientRect().top / scrollDistance
            ));

            const coverProgress = Math.min(rawProgress / phases.coverPortion, 1);
            const progress = Math.max(0, (rawProgress - phases.moveStart) / (1 - phases.moveStart));
            const moveProgress = Math.min(progress / phases.moveSpan, 1);
            const drawProgress = Math.max(0, Math.min(1, (progress - phases.moveSpan) / phases.drawSpan));

            introLayer.style(
                "pointer-events",
                coverProgress === 1 && moveProgress === 0 ? "auto" : "none"
            );

            if (coverProgress < 1 || moveProgress > 0) {
                resetIntroHover();
            }

            introCopy.style("opacity", moveProgress === 0 ? 1 : 0);
            applyScreenText(coverProgress);

            coverDescription.style("opacity", 1 - coverProgress);

            introSummary.style(
                "opacity",
                coverProgress === 1 && moveProgress === 0 ? 1 : 0
            );

            introCircles.attr("transform", (d, i) => {
                const grid = gridPosition(i, metrics);
                const startX = d3.interpolateNumber(coverPositions[i].x, grid.x)(coverProgress);
                const startY = d3.interpolateNumber(coverPositions[i].y, grid.y)(coverProgress);
                const endX = xScale(Number(d.firstSegment.Start_Year));
                const endY = d.firstSegment.y;
                const x = d3.interpolateNumber(startX, endX)(moveProgress);
                const y = d3.interpolateNumber(startY, endY)(moveProgress);
                const radius = d3.interpolateNumber(introRadius, pointRadius)(moveProgress);

                return `translate(${x}, ${y}) scale(${radius / introRadius})`;
            });

            overviewElements
                .filter(".year-bands, .time-grid, .time-axis, .country-label")
                .style("opacity", moveProgress);

            svg.select(".historical-events")
                .style("opacity", drawProgress === 1 ? 1 : 0);

            timelineInstruction.style("opacity", drawProgress === 1 ? 1 : 0);

            const revealYear = d3.interpolateNumber(minYear, maxYear + 1)(drawProgress);

            revealRect.attr("width", xScale(revealYear) - margin.left);

            introLayer.style("opacity", moveProgress < 1 ? 1 : 0);

            overviewElements
                .filter(".project-line, .segment-connector")
                .style("opacity", moveProgress === 1 ? 1 : 0)
                .attr("clip-path", drawProgress < 1 ? "url(#timeline-reveal)" : null);

            overviewElements
                .filter(".project-label")
                .style("opacity", moveProgress === 1 ? 1 : 0)
                .style("pointer-events", drawProgress === 1 ? "auto" : "none");

            overviewElements
                .filter(".project-point")
                .style("opacity", d => {
                    const isFirst = introProjects.some(p =>
                        p.firstSegment.y === d.y &&
                        Number(p.firstSegment.Start_Year) === d.year
                    );

                    return moveProgress === 1 && (isFirst || d.year <= revealYear) ? 1 : 0;
                })
                .style("pointer-events", drawProgress === 1 ? null : "none");
        }

        window.addEventListener("scroll", updateIntro);
        updateIntro();

        document.querySelector("body > h1").hidden = true;
        document.getElementById("status").hidden = true;


        /* ----------------------------------------------------------------
           HISTORICAL EVENTS
           importantdates.csv: ID, Date, Start Date, End Date,
           First Event, Second Event, Third Event.
           The search below keeps the current label positions.
           ---------------------------------------------------------------- */
        const historicalText = await d3.text(DATA_FILES.dates);
        const historicalData = loadTable(historicalText);
        const historical = DESIGN.historical;
        const historicalTop = plotBottom;

        const historicalEvents = historicalData.map(d => ({
            id: d.ID,
            date: d.Date,
            year: Number(d["Start Date"]),
            endYear: Number(d["End Date"]),
            events: [
                d["First Event"],
                d["Second Event"],
                d["Third Event"]
            ].filter(value => value && value.trim() !== "")
        }));

        const historicalLayer = svg.append("g")
            .attr("class", "historical-events")
            .style("opacity", 0);

        const historicalLayout = historicalEvents
            .filter(d => d.year >= minYear && d.year <= maxYear)
            .map(d => ({
                ...d,
                x: xScale((d.year + (d.endYear || d.year) + 1) / 2)
            }))
            .sort((a, b) => a.x - b.x);

        const historicalLines = historicalLayer.append("g");

        const historicalLabels = historicalLayer.append("g")
            .selectAll("text")
            .data(historicalLayout)
            .join("text")
            .attr("font-size", historical.fontSize)
            .attr("fill", historical.labelColor);

        historicalLabels.each(function (d) {
            const label = d3.select(this);

            label.append("tspan")
                .attr("x", 0)
                .attr("y", 0)
                .attr("font-weight", "bold")
                .text(d.date || d.year);

            d.events.forEach((event, eventIndex) => {
                wrapByWords(event, historical.maxChars).forEach((line, lineIndex) => {
                    label.append("tspan")
                        .attr("x", 0)
                        .attr("dy",
                            historical.lineHeight +
                            (eventIndex > 0 && lineIndex === 0 ? historical.eventGap : 0)
                        )
                        .text(line);
                });
            });

            const bounds = this.getBBox();
            d.textWidth = bounds.width;
            d.textHeight = bounds.height;
            d.textOffsetY = bounds.y;
        });

        const periodTracks = [];

        historicalLayout.forEach(d => {
            if (d.endYear && d.endYear !== d.year) {
                const x1 = xScale(d.year);
                const x2 = xScale(d.endYear + 1);
                let track = periodTracks.findIndex(
                    end => end + historical.trackClearance <= x1
                );

                if (track === -1) track = periodTracks.length;
                periodTracks[track] = x2;
            }
        });

        const historicalTextTop =
            historicalTop + historical.textTopGap + periodTracks.length * historical.trackGap;

        function arrangeHistoricalLabels(items, sides) {
            const placed = [];

            for (const d of items) {
                const levels = [
                    historicalTextTop,
                    ...placed.map(p => p.bottom + historical.boxGap)
                ].sort((a, b) => a - b);

                let position = null;

                for (const top of levels) {
                    for (const side of sides) {
                        const left = side === "right"
                            ? d.x + historical.textGap
                            : d.x - historical.textGap - d.textWidth;
                        const right = left + d.textWidth;
                        const bottom = top + d.textHeight;

                        if (left < historical.edgePadding || right > width - historical.edgePadding) {
                            continue;
                        }

                        const collision = placed.some(p =>
                            left < p.right + historical.boxGap &&
                            right > p.left - historical.boxGap &&
                            top < p.bottom + historical.boxGap &&
                            bottom > p.top - historical.boxGap
                        );

                        if (!collision) {
                            position = { ...d, side, left, right, top, bottom };
                            break;
                        }
                    }

                    if (position) break;
                }

                if (!position) return null;
                placed.push(position);
            }

            return placed;
        }

        const possibleLayouts = [
            arrangeHistoricalLabels(historicalLayout, ["right", "left"]),
            arrangeHistoricalLabels(historicalLayout, ["left", "right"]),
            arrangeHistoricalLabels([...historicalLayout].reverse(), ["right", "left"]),
            arrangeHistoricalLabels([...historicalLayout].reverse(), ["left", "right"]),
            arrangeHistoricalLabels(historicalLayout, ["left"]),
            arrangeHistoricalLabels([...historicalLayout].reverse(), ["right"])
        ].filter(Boolean);

        let seed = historical.layoutSeed;

        function layoutRandom() {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            return seed / 4294967296;
        }

        for (let attempt = 0; attempt < historical.layoutAttempts; attempt++) {
            const order = [...historicalLayout];

            for (let i = order.length - 1; i > 0; i--) {
                const j = Math.floor(layoutRandom() * (i + 1));
                [order[i], order[j]] = [order[j], order[i]];
            }

            const sides = attempt % 2 === 0
                ? ["right", "left"]
                : ["left", "right"];
            const layout = arrangeHistoricalLabels(order, sides);

            if (layout) possibleLayouts.push(layout);
        }

        possibleLayouts.sort((a, b) =>
            d3.max(a, d => d.bottom) - d3.max(b, d => d.bottom) ||
            d3.sum(a, d => d.bottom) - d3.sum(b, d => d.bottom)
        );

        const bestLayout = possibleLayouts[0] || [];
        const historicalPositions = new Map(bestLayout.map(d => [d.id, d]));

        historicalLabels.each(function (d) {
            const p = historicalPositions.get(d.id);

            if (!p) {
                d3.select(this).style("display", "none");
                return;
            }

            const textX = p.side === "right" ? p.left : p.right;

            d3.select(this)
                .attr("text-anchor", p.side === "right" ? "start" : "end")
                .attr("transform", `translate(${textX}, ${p.top - d.textOffsetY})`);
        });

        historicalLines.selectAll(".historical-connector")
            .data(bestLayout)
            .join("line")
            .attr("class", "historical-connector")
            .attr("x1", d => d.x)
            .attr("x2", d => d.x)
            .attr("y1", historicalTop + historical.connectorTop)
            .attr("y2", d => d.bottom)
            .attr("stroke", historical.lineColor)
            .attr("stroke-width", historical.lineWidth);

        const historicalMask = svg.append("defs")
            .append("mask")
            .attr("id", "historical-text-mask")
            .attr("maskUnits", "userSpaceOnUse")
            .attr("x", 0)
            .attr("y", 0)
            .attr("width", width)
            .attr("height", introViewportHeight);

        historicalMask.append("rect")
            .attr("width", width)
            .attr("height", introViewportHeight)
            .attr("fill", "white");

        historicalMask.selectAll(".text-mask")
            .data(bestLayout)
            .join("rect")
            .attr("class", "text-mask")
            .attr("x", d => d.left - historical.maskPadding)
            .attr("y", d => d.top - historical.maskPadding)
            .attr("width", d => d.textWidth + historical.maskPadding * 2)
            .attr("height", d => d.textHeight + historical.maskPadding * 2)
            .attr("fill", "black");

        historicalLines.attr("mask", "url(#historical-text-mask)");

        updateIntro();

    })
    .catch(function (error) {
        console.error(error);
        document.getElementById("status").textContent = "Error loading data.";
    });
