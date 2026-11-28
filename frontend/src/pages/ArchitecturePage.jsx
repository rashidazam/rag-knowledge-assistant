
import { useState } from "react";

import {
  Box,
  Paper,
  Stack,
  Typography,
  Chip,
  Divider,
  Button,
  Slider,
  LinearProgress,
  Alert,
  Container,
  useTheme,
  alpha,
} from "@mui/material";

import { Link } from "react-router-dom";

import {
  FileText,
  Globe,
  Type,
  Database,
  BrainCircuit,
  Workflow,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  ArrowLeftRight,
  Search,
  Layers,
  Sparkles,
  MessageSquare,
  Code2,
  Server,
  Monitor,
  Bot,
  Cloud,
  Scissors,
  Binary,
  BookOpen,
  Filter,
  Network,
} from "lucide-react";

/* =========================================================
   SHARED UI COMPONENTS
========================================================= */

const sections = [
  { id: "overview", label: "Overview" },
  { id: "ingestion", label: "Ingestion" },
  { id: "chunking", label: "Chunking" },
  { id: "embeddings", label: "Embeddings" },
  { id: "storage", label: "Vector Storage" },
  { id: "retrieval", label: "Retrieval" },
  { id: "similarity", label: "Cosine Similarity" },
  { id: "generation", label: "Generation" },
  { id: "mcp", label: "MCP" },
  { id: "deployment", label: "Deployment" },
];

function Section({ id, number, title, description, children }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: 85,
        mb: 7,
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Typography
          color="primary.main"
          fontWeight={800}
          variant="h5"
        >
          {number}
        </Typography>

        <Typography
          component="h2"
          variant="h5"
          fontWeight={700}
        >
          {title}
        </Typography>
      </Stack>

      <Typography
        color="text.secondary"
        sx={{ mt: 1.5, mb: 3, lineHeight: 1.8 }}
      >
        {description}
      </Typography>

      <Stack spacing={2.5}>{children}</Stack>
    </Box>
  );
}

function FlowCard({
  icon: Icon,
  title,
  description,
  file,
  color,
  children,
}) {
  const theme = useTheme();
  const accent = color || theme.palette.primary.main;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        textAlign: "center",
        minWidth: 0,
        height: "100%",
        transition: "border-color 150ms ease",
        "&:hover": {
          borderColor: accent,
        },
      }}
    >
      {Icon && (
        <Box
          sx={{
            width: 48,
            height: 48,
            mx: "auto",
            mb: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2,
            color: accent,
            bgcolor: alpha(accent, 0.12),
          }}
        >
          <Icon size={24} />
        </Box>
      )}

      <Typography fontWeight={700}>
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, lineHeight: 1.7 }}
        >
          {description}
        </Typography>
      )}

      {file && (
        <Chip
          label={file}
          size="small"
          variant="outlined"
          sx={{
            mt: 1.5,
            maxWidth: "100%",
            fontFamily: "monospace",
            fontSize: 11,
          }}
        />
      )}

      {children && <Box sx={{ mt: 2 }}>{children}</Box>}
    </Paper>
  );
}

function Connector({ label, bidirectional = false }) {
  const Icon = bidirectional ? ArrowLeftRight : ArrowDown;

  return (
    <Stack
      alignItems="center"
      spacing={0.5}
      sx={{ py: 0.5, color: "text.secondary" }}
    >
      <Icon
        size={22}
        style={{
          transform: bidirectional ? "rotate(90deg)" : undefined,
        }}
      />

      {label && (
        <Typography variant="caption">
          {label}
        </Typography>
      )}
    </Stack>
  );
}

function Diagram({ children }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 1.5, md: 3 },
        borderRadius: 3,
        bgcolor: "background.default",
      }}
    >
      <Stack spacing={1.5}>{children}</Stack>
    </Paper>
  );
}

function Columns({ children, count = 2 }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: `repeat(${count}, minmax(0, 1fr))`,
        },
        gap: 1.5,
      }}
    >
      {children}
    </Box>
  );
}

function CodeExample({ title, code }) {
  return (
    <Paper variant="outlined" sx={{ overflow: "hidden" }}>
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{
          px: 2,
          py: 1.5,
          bgcolor: "action.hover",
        }}
      >
        <Code2 size={17} />

        <Typography variant="caption" fontWeight={700}>
          {title}
        </Typography>
      </Stack>

      <Box
        component="pre"
        tabIndex={0}
        sx={{
          m: 0,
          p: 2,
          overflowX: "auto",
          fontFamily: "monospace",
          fontSize: 12,
          lineHeight: 1.8,
          color: "text.primary",
        }}
      >
        <code>{code}</code>
      </Box>
    </Paper>
  );
}

function Explanation({ title, children }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.5,
        borderLeft: "3px solid",
        borderLeftColor: "primary.main",
      }}
    >
      <Typography fontWeight={700} sx={{ mb: 1 }}>
        {title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ lineHeight: 1.8 }}
        component="div"
      >
        {children}
      </Typography>
    </Paper>
  );
}

/* =========================================================
   INTERACTIVE CHUNKING DEMO
========================================================= */

const sampleText = `
React is a JavaScript library for building user interfaces
from reusable components. Components describe UI based on
props and state. When state changes React schedules rendering
and updates the DOM as needed. The useState hook adds local
state to a functional component. The useEffect hook synchronizes
components with external systems such as timers and subscriptions.
`;

function ChunkingDemo() {
  const theme = useTheme();

  const [chunkSize, setChunkSize] = useState(20);
  const [overlap, setOverlap] = useState(5);

  const words = sampleText.trim().split(/\s+/);
  const chunks = [];

  const step = chunkSize - overlap;

  for (let start = 0; start < words.length; start += step) {
    const end = Math.min(start + chunkSize, words.length);

    chunks.push({
      start,
      end,
      words: words.slice(start, end),
    });

    if (end === words.length) break;
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Scissors size={20} />

        <Typography variant="h6" fontWeight={700}>
          Interactive Chunking Playground
        </Typography>
      </Stack>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1, mb: 3 }}
      >
        Change the chunk size and overlap to understand how
        a large document is divided into smaller pieces.
      </Typography>

      <Columns>
        <Box sx={{ px: 1 }}>
          <Typography variant="body2" fontWeight={600}>
            Chunk size: {chunkSize} words
          </Typography>

          <Slider
            aria-label="Chunk size"
            value={chunkSize}
            min={10}
            max={35}
            step={5}
            valueLabelDisplay="auto"
            onChange={(_, value) => {
              setChunkSize(value);
              setOverlap((previous) =>
                Math.min(previous, value - 1)
              );
            }}
          />
        </Box>

        <Box sx={{ px: 1 }}>
          <Typography variant="body2" fontWeight={600}>
            Overlap: {overlap} words
          </Typography>

          <Slider
            aria-label="Chunk overlap"
            value={overlap}
            min={0}
            max={Math.min(10, chunkSize - 1)}
            step={1}
            valueLabelDisplay="auto"
            onChange={(_, value) => setOverlap(value)}
          />
        </Box>
      </Columns>

      <Stack
        direction="row"
        useFlexGap
        flexWrap="wrap"
        spacing={1}
        sx={{ my: 2 }}
      >
        <Chip label={`${words.length} total words`} />
        <Chip label={`${chunks.length} chunks`} color="primary" />
        <Chip label={`${step} word stride`} variant="outlined" />
      </Stack>

      <Paper
        variant="outlined"
        sx={{ p: 2, mb: 2, bgcolor: "background.default" }}
      >
        <Typography variant="caption" color="text.secondary">
          ORIGINAL DOCUMENT
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.9 }}>
          {words.join(" ")}
        </Typography>
      </Paper>

      <Stack spacing={1.5}>
        {chunks.map((chunk, index) => (
          <Paper
            key={`${chunk.start}-${chunk.end}`}
            variant="outlined"
            sx={{ p: 2 }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography color="primary.main" fontWeight={700}>
                Chunk {index + 1}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Words {chunk.start + 1}–{chunk.end}
              </Typography>
            </Stack>

            <Box sx={{ lineHeight: 2.1, fontSize: 14 }}>
              {chunk.words.map((word, wordIndex) => {
                const overlapsPrevious =
                  index > 0 && wordIndex < overlap;

                const overlapsNext =
                  index < chunks.length - 1 &&
                  wordIndex >= chunk.words.length - overlap;

                const highlighted =
                  overlapsPrevious || overlapsNext;

                return (
                  <Box
                    component="span"
                    key={wordIndex}
                    sx={{
                      bgcolor: highlighted
                        ? alpha(theme.palette.warning.main, 0.2)
                        : "transparent",
                      color: highlighted
                        ? "warning.main"
                        : "text.primary",
                      borderRadius: 0.5,
                      px: highlighted ? 0.25 : 0,
                    }}
                  >
                    {word}{" "}
                  </Box>
                );
              })}
            </Box>
          </Paper>
        ))}
      </Stack>

      <Alert severity="info" sx={{ mt: 2 }}>
        Highlighted words are shared between adjacent chunks.
        Overlap helps preserve context across chunk boundaries.
        Our actual backend uses 120 words per chunk with
        20 words of overlap.
      </Alert>
    </Paper>
  );
}

/* =========================================================
   EMBEDDING VISUALIZATION
========================================================= */

function EmbeddingDemo() {
  const theme = useTheme();

  // Illustrative values only, not actual model output.
  const values = [
    0.024, -0.182, 0.315, 0.091,
    -0.072, 0.146, -0.214, 0.281,
    0.052, -0.096, 0.118, 0.203,
  ];

  return (
    <Diagram>
      <FlowCard
        icon={FileText}
        title="Text Chunk"
        description="React is a JavaScript library for building user interfaces."
      />

      <Connector label="Input text" />

      <FlowCard
        icon={BrainCircuit}
        title="Transformer Embedding Model"
        description="Xenova/all-MiniLM-L6-v2"
        file="embeddings.js"
      >
        <Stack
          direction="row"
          justifyContent="center"
          useFlexGap
          flexWrap="wrap"
          spacing={1}
        >
          <Chip label="Tokenization" size="small" />
          <Chip label="Transformer inference" size="small" />
          <Chip label="Mean pooling" size="small" />
          <Chip label="Normalization" size="small" />
        </Stack>
      </FlowCard>

      <Connector label="Numeric representation" />

      <Paper variant="outlined" sx={{ p: 2.5 }}>
        <Typography fontWeight={700} textAlign="center">
          384-Dimensional Embedding Vector
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(3, minmax(0, 1fr))",
              sm: "repeat(6, minmax(0, 1fr))",
            },
            gap: 1,
            mt: 2,
          }}
        >
          {values.map((value, index) => (
            <Box
              key={index}
              sx={{
                p: 1.5,
                textAlign: "center",
                borderRadius: 1,
                fontFamily: "monospace",
                fontSize: 12,
                bgcolor: alpha(
                  value >= 0
                    ? theme.palette.primary.main
                    : theme.palette.info.main,
                  0.1 + Math.abs(value) * 0.5
                ),
              }}
            >
              {value.toFixed(3)}
            </Box>
          ))}
        </Box>

        <Typography
          color="text.secondary"
          textAlign="center"
          sx={{ mt: 2 }}
        >
          ... remaining 372 dimensions
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          textAlign="center"
          sx={{ mt: 1 }}
        >
          Illustrative vector values, not actual model output.
        </Typography>
      </Paper>
    </Diagram>
  );
}

/* =========================================================
   INTERACTIVE COSINE SIMILARITY
========================================================= */

function CosineSimilarityDemo() {
  const theme = useTheme();

  const [angle, setAngle] = useState(25);

  const radians = (angle * Math.PI) / 180;
  const cosine = Math.cos(radians);
  const similarity = Math.abs(cosine) < 1e-10 ? 0 : cosine;
  const distance = 1 - similarity;

  const originX = 200;
  const originY = 190;
  const length = 135;

  const vectorX = originX + length * Math.cos(radians);
  const vectorY = originY - length * Math.sin(radians);

  const primary = theme.palette.primary.main;
  const green = theme.palette.success.main;
  const muted = theme.palette.text.secondary;

  const arcRadius = 40;
  const arcX = originX + arcRadius * Math.cos(radians);
  const arcY = originY - arcRadius * Math.sin(radians);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h6" fontWeight={700}>
        Interactive Cosine Similarity
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        Move the slider to change the angle between the
        question vector and a document vector.
      </Typography>

      <Box
        sx={{
          mt: 3,
          borderRadius: 2,
          bgcolor: "background.default",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 400 250"
          width="100%"
          role="img"
          aria-label={`Two vectors with an angle of ${angle} degrees and cosine similarity ${similarity.toFixed(4)}`}
          style={{ display: "block", maxHeight: 350 }}
        >
          <defs>
            <marker
              id="questionArrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" fill={primary} />
            </marker>

            <marker
              id="documentArrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" fill={green} />
            </marker>
          </defs>

          {Array.from({ length: 9 }, (_, i) => (
            <line
              key={`vertical-${i}`}
              x1={40 + i * 40}
              y1="20"
              x2={40 + i * 40}
              y2="230"
              stroke={muted}
              opacity="0.12"
            />
          ))}

          {Array.from({ length: 6 }, (_, i) => (
            <line
              key={`horizontal-${i}`}
              x1="20"
              y1={30 + i * 40}
              x2="380"
              y2={30 + i * 40}
              stroke={muted}
              opacity="0.12"
            />
          ))}

          <line
            x1="20"
            y1={originY}
            x2="380"
            y2={originY}
            stroke={muted}
            opacity="0.5"
          />

          <line
            x1={originX}
            y1="15"
            x2={originX}
            y2="230"
            stroke={muted}
            opacity="0.5"
          />

          {angle > 0 && (
            <path
              d={`M ${originX + arcRadius} ${originY}
                  A ${arcRadius} ${arcRadius}
                  0 0 0 ${arcX} ${arcY}`}
              stroke={theme.palette.warning.main}
              strokeWidth="2"
              fill="none"
            />
          )}

          <line
            x1={originX}
            y1={originY}
            x2={originX + length}
            y2={originY}
            stroke={primary}
            strokeWidth="3"
            markerEnd="url(#questionArrow)"
          />

          <line
            x1={originX}
            y1={originY}
            x2={vectorX}
            y2={vectorY}
            stroke={green}
            strokeWidth="3"
            markerEnd="url(#documentArrow)"
          />

          <circle
            cx={originX}
            cy={originY}
            r="4"
            fill={muted}
          />

          <text
            x="300"
            y="218"
            fill={primary}
            fontSize="12"
            textAnchor="middle"
          >
            Question
          </text>

          <text
            x={vectorX}
            y={vectorY - 15}
            fill={green}
            fontSize="12"
            textAnchor="middle"
          >
            Document
          </text>

          <text
            x={originX + 58 * Math.cos(radians / 2)}
            y={originY - 58 * Math.sin(radians / 2) - 5}
            fill={theme.palette.warning.main}
            fontSize="13"
            textAnchor="middle"
          >
            {angle}°
          </text>
        </svg>
      </Box>

      <Stack
        direction="row"
        justifyContent="space-between"
        sx={{ mt: 3 }}
      >
        <Typography variant="body2" fontWeight={600}>
          Angle between vectors
        </Typography>

        <Typography fontWeight={700}>
          {angle}°
        </Typography>
      </Stack>

      <Box sx={{ px: 1, mb: 3 }}>
        <Slider
          aria-label="Angle between vectors"
          min={0}
          max={180}
          step={1}
          value={angle}
          onChange={(_, value) => setAngle(value)}
          marks={[
            { value: 0, label: "0°" },
            { value: 90, label: "90°" },
            { value: 180, label: "180°" },
          ]}
        />
      </Box>

      <Columns>
        <Paper variant="outlined" sx={{ p: 2, textAlign: "center" }}>
          <Typography variant="caption" color="text.secondary">
            Cosine similarity
          </Typography>

          <Typography
            variant="h4"
            color="primary.main"
            fontWeight={800}
          >
            {similarity.toFixed(4)}
          </Typography>
        </Paper>

        <Paper variant="outlined" sx={{ p: 2, textAlign: "center" }}>
          <Typography variant="caption" color="text.secondary">
            Cosine distance
          </Typography>

          <Typography variant="h4" fontWeight={800}>
            {distance.toFixed(4)}
          </Typography>
        </Paper>
      </Columns>

      <Box
        sx={{
          mt: 3,
          p: 2,
          bgcolor: "action.hover",
          borderRadius: 2,
          textAlign: "center",
        }}
      >
        <Typography
          fontWeight={600}
          sx={{ fontFamily: "monospace", overflowWrap: "anywhere" }}
        >
          similarity = (A · B) / (||A|| × ||B||)
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          distance = 1 − similarity
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mt: 2 }}>
        {angle === 0
          ? "Both vectors point in the same direction. Cosine similarity is 1."
          : angle < 90
          ? "The vectors have positive cosine similarity. Smaller angles indicate greater directional similarity."
          : angle === 90
          ? "The vectors are orthogonal. Cosine similarity is zero."
          : angle === 180
          ? "The vectors point in opposite directions. Cosine similarity is -1."
          : "The vectors have negative cosine similarity."}
      </Alert>

      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        sx={{ mt: 2 }}
      >
        This demonstration uses two-dimensional vectors for
        visualization. Our real embedding vectors contain
        384 dimensions. Similarity is not a probability or
        a measure of answer correctness.
      </Typography>
    </Paper>
  );
}

/* =========================================================
   TOP-K RETRIEVAL DEMO
========================================================= */

const exampleResults = [
  { title: "React introduction", similarity: 0.94 },
  { title: "React components", similarity: 0.86 },
  { title: "React hooks", similarity: 0.72 },
  { title: "Redux store", similarity: 0.38 },
  { title: "Weather forecast", similarity: 0.08 },
];

function RetrievalDemo() {
  const [topK, setTopK] = useState(3);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h6" fontWeight={700}>
        Top-K Retrieval Playground
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1, mb: 2 }}
      >
        Question: What is React?
      </Typography>

      <Typography variant="body2" fontWeight={600}>
        Number of chunks to retrieve: {topK}
      </Typography>

      <Box sx={{ px: 1, mb: 3 }}>
        <Slider
          aria-label="Number of chunks to retrieve"
          value={topK}
          min={1}
          max={5}
          step={1}
          marks
          valueLabelDisplay="auto"
          onChange={(_, value) => setTopK(value)}
        />
      </Box>

      <Stack spacing={2.5}>
        {exampleResults.map((item, index) => {
          const selected = index < topK;

          return (
            <Box key={item.title}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={1}
                sx={{ mb: 1 }}
              >
                <Typography
                  variant="body2"
                  fontWeight={selected ? 700 : 400}
                >
                  {item.title}
                </Typography>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                >
                  {selected && (
                    <Chip
                      label="Retrieved"
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )}

                  <Typography
                    variant="body2"
                    fontFamily="monospace"
                  >
                    {item.similarity.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={item.similarity * 100}
                sx={{
                  height: 9,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                  "& .MuiLinearProgress-bar": {
                    bgcolor: selected
                      ? "primary.main"
                      : "text.disabled",
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          );
        })}
      </Stack>

      <Alert severity="info" sx={{ mt: 3 }}>
        Our current RAG pipeline uses Top-K = 3.
        Without a minimum similarity threshold, Top-K
        retrieval can return weakly related chunks.
      </Alert>

      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        sx={{ mt: 1.5 }}
      >
        All scores in this playground are illustrative.
        Changing the slider does not modify the backend.
      </Typography>
    </Paper>
  );
}

/* =========================================================
   MAIN ARCHITECTURE PAGE
========================================================= */

export default function ArchitecturePage() {
  const theme = useTheme();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Page introduction */}
        <Box sx={{ mb: 4 }}>
          <Button
            component={Link}
            to="/"
            startIcon={<ArrowLeft size={17} />}
            size="small"
            sx={{ mb: 3 }}
          >
            Back to chat
          </Button>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            sx={{ mb: 2 }}
          >
            <Chip
              icon={<BookOpen size={15} />}
              label="Interactive Learning Guide"
              color="primary"
              variant="outlined"
            />

            <Chip label="Version 1.0" variant="outlined" />
          </Stack>

          <Typography
            component="h1"
            fontWeight={800}
            sx={{
              fontSize: { xs: 30, md: 42 },
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            How RAG Works
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              maxWidth: 800,
              lineHeight: 1.9,
              fontSize: { xs: 14, md: 16 },
            }}
          >
            Explore the complete system design behind this
            Retrieval-Augmented Generation application.
            Follow the journey from raw documents to vector
            embeddings, semantic retrieval, prompt augmentation,
            and context-grounded AI responses.
          </Typography>

          <Stack
            direction="row"
            useFlexGap
            flexWrap="wrap"
            spacing={1}
            sx={{ mt: 3 }}
          >
            {[
              "React",
              "Node.js",
              "Express",
              "Transformers.js",
              "PostgreSQL",
              "pgvector",
              "Gemini",
              "MCP",
              "Vercel",
              "Neon",
            ].map((technology) => (
              <Chip
                key={technology}
                label={technology}
                size="small"
                variant="outlined"
              />
            ))}
          </Stack>
        </Box>

        {/* Sticky section navigation */}
        <Paper
          component="nav"
          aria-label="Architecture sections"
          variant="outlined"
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 5,
            p: 1,
            mb: 4,
            display: "flex",
            gap: 0.5,
            overflowX: "auto",
            bgcolor: "background.paper",
          }}
        >
          {sections.map((section) => (
            <Button
              key={section.id}
              size="small"
              color="inherit"
              onClick={() => scrollToSection(section.id)}
              sx={{
                flexShrink: 0,
                whiteSpace: "nowrap",
                fontSize: 12,
              }}
            >
              {section.label}
            </Button>
          ))}
        </Paper>

        {/* 01 - OVERVIEW */}
        <Section
          id="overview"
          number="01"
          title="Overall System Architecture"
          description="RAG combines information retrieval with a large language model. Our application has two main pipelines: document ingestion and question answering."
        >
          <Diagram>
            <Columns>
              <FlowCard
                icon={FileText}
                title="Document Ingestion"
                description="Upload PDFs, URLs or plain text."
              />

              <FlowCard
                icon={MessageSquare}
                title="Question Answering"
                description="Ask questions about your knowledge base."
              />
            </Columns>

            <Connector />

            <FlowCard
              icon={Monitor}
              title="React Frontend"
              description="Document upload, chat interface, source visualization and architecture guide."
            />

            <Connector label="HTTP REST API" bidirectional />

            <FlowCard
              icon={Server}
              title="Node.js + Express"
              description="Handles ingestion, retrieval, generation and MCP requests."
              file="server.js"
            />

            <Connector />

            <Columns>
              <FlowCard
                icon={BrainCircuit}
                title="Transformers.js"
                description="Generates document and question embeddings."
              />

              <FlowCard
                icon={Database}
                title="PostgreSQL + pgvector"
                description="Stores text and performs vector similarity search."
                color={theme.palette.success.main}
              />

              <FlowCard
                icon={Sparkles}
                title="Gemini LLM"
                description="Generates answers using retrieved context."
              />

              <FlowCard
                icon={Network}
                title="MCP Server"
                description="Exposes knowledge retrieval to external AI hosts."
              />
            </Columns>
          </Diagram>

          <Explanation title="Why do we need RAG?">
            An LLM has pretrained knowledge, but it may not
            know the contents of our private or newly created
            documents. RAG retrieves relevant information at
            request time and supplies it to the LLM without
            retraining the model.
          </Explanation>
        </Section>

        {/* 02 - INGESTION */}
        <Section
          id="ingestion"
          number="02"
          title="Document Ingestion"
          description="Ingestion converts raw information into searchable knowledge. It happens when a user adds a document to the application."
        >
          <Diagram>
            <Columns count={3}>
              <FlowCard
                icon={FileText}
                title="PDF"
                description="Extract selectable text using pdf-parse."
                file="pdf-loader.js"
              />

              <FlowCard
                icon={Globe}
                title="Webpage URL"
                description="Fetch HTML and extract readable text using Cheerio."
                file="url-loader.js"
              />

              <FlowCard
                icon={Type}
                title="Plain Text"
                description="Accept text directly from the user."
                file="server.js"
              />
            </Columns>

            <Connector label="Extract document text" />

            <FlowCard
              icon={Filter}
              title="Text Normalization"
              description="Remove null characters, normalize Unicode and collapse unnecessary whitespace."
              file="chunker.js"
            />

            <Connector />

            <FlowCard
              icon={Scissors}
              title="Chunking"
              description="Divide the normalized text into smaller overlapping chunks."
            />

            <Connector />

            <FlowCard
              icon={Binary}
              title="Embedding Generation"
              description="Generate a numeric vector for each chunk."
            />

            <Connector />

            <FlowCard
              icon={Database}
              title="Vector Database"
              description="Persist document metadata, chunk text and embeddings."
              file="ingest.js"
              color={theme.palette.success.main}
            />
          </Diagram>

          <CodeExample
            title="Ingestion API endpoints"
            code={`POST /api/documents
POST /api/documents/pdf
POST /api/documents/url`}
          />

          <Explanation title="When does ingestion happen?">
            Document embeddings are generated during ingestion
            and stored in PostgreSQL. We do not need to
            regenerate every document embedding whenever a
            user asks a question.
          </Explanation>
        </Section>

        {/* 03 - CHUNKING */}
        <Section
          id="chunking"
          number="03"
          title="Text Chunking and Overlap"
          description="Large documents are divided into smaller units so that the retrieval engine can find specific relevant passages instead of returning an entire document."
        >
          <Columns count={3}>
            <FlowCard
              icon={Scissors}
              title="120 Words"
              description="Maximum target size of each chunk."
            />

            <FlowCard
              icon={Layers}
              title="20 Words"
              description="Overlap between adjacent chunks."
            />

            <FlowCard
              icon={ArrowRight}
              title="100 Words"
              description="Stride between consecutive chunks."
            />
          </Columns>

          <ChunkingDemo />

          <CodeExample
            title="Word-based chunking — core logic"
            code={`const words = cleanedText.split(" ");
const chunks = [];
const step = chunkSize - overlap;

for (let start = 0; start < words.length; start += step) {
  const end = Math.min(start + chunkSize, words.length);

  chunks.push(words.slice(start, end).join(" "));

  if (end === words.length) break;
}

// Our application uses:
// chunkText(content, 120, 20);`}
          />

          <Explanation title="Why overlap is important">
            A sentence or concept may cross a chunk boundary.
            Overlap preserves some surrounding context in
            adjacent chunks. Our v1 implementation uses
            word-based chunking, not token-based or semantic
            chunking.
          </Explanation>
        </Section>

        {/* 04 - EMBEDDINGS */}
        <Section
          id="embeddings"
          number="04"
          title="Embedding Generation"
          description="An embedding is a numeric representation of text. A trained embedding model maps text into a vector space where related meanings tend to have similar vector directions."
        >
          <EmbeddingDemo />

          <CodeExample
            title="embeddings.js — core implementation"
            code={`import { pipeline } from "@huggingface/transformers";

const extractor = await pipeline(
  "feature-extraction",
  "Xenova/all-MiniLM-L6-v2"
);

const output = await extractor(text, {
  pooling: "mean",
  normalize: true,
});

const embedding = Array.from(output.data);

// embedding.length === 384`}
          />

          <Explanation title="Does Transformers.js call Gemini?">
            No. Transformers.js runs the embedding model
            inside our backend environment. Model files may
            need to be downloaded and cached, but embedding
            inference does not require a hosted Gemini API
            call. Gemini is used later for answer generation.
          </Explanation>

          <Explanation title="Why use the same embedding model?">
            Both document chunks and user questions must be
            represented in the same embedding space. Using
            different incompatible models would make their
            vector comparisons unreliable.
          </Explanation>
        </Section>

        {/* 05 - STORAGE */}
        <Section
          id="storage"
          number="05"
          title="Vector Database and Storage"
          description="We use PostgreSQL with the pgvector extension. The database stores the original text alongside its embedding, allowing us to retrieve human-readable context after performing vector search."
        >
          <Diagram>
            <FlowCard
              icon={Database}
              title="Neon PostgreSQL"
              description="Cloud-hosted PostgreSQL with pgvector enabled."
              color={theme.palette.success.main}
            />

            <Connector />

            <Columns>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography
                  fontWeight={700}
                  color="primary.main"
                  sx={{ mb: 2 }}
                >
                  documents
                </Typography>

                {[
                  ["id", "PRIMARY KEY"],
                  ["title", "TEXT"],
                  ["created_at", "TIMESTAMPTZ"],
                ].map(([name, type]) => (
                  <Stack
                    key={name}
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ py: 1, borderBottom: 1, borderColor: "divider" }}
                  >
                    <Typography variant="body2">{name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {type}
                    </Typography>
                  </Stack>
                ))}
              </Paper>

              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography
                  fontWeight={700}
                  color="primary.main"
                  sx={{ mb: 2 }}
                >
                  document_chunks
                </Typography>

                {[
                  ["id", "PRIMARY KEY"],
                  ["document_id", "FOREIGN KEY"],
                  ["chunk_index", "INTEGER"],
                  ["content", "TEXT"],
                  ["embedding", "VECTOR(384)"],
                ].map(([name, type]) => (
                  <Stack
                    key={name}
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ py: 1, borderBottom: 1, borderColor: "divider" }}
                  >
                    <Typography variant="body2">{name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {type}
                    </Typography>
                  </Stack>
                ))}
              </Paper>
            </Columns>

            <Typography
              textAlign="center"
              variant="body2"
              color="text.secondary"
            >
              One document → Many document chunks
            </Typography>
          </Diagram>

          <CodeExample
            title="PostgreSQL database schema"
            code={`CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE documents (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE document_chunks (
  id SERIAL PRIMARY KEY,
  document_id INTEGER NOT NULL
    REFERENCES documents(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL,
  content TEXT NOT NULL,
  embedding VECTOR(384) NOT NULL
);`}
          />

          <Explanation title="Why store text as well as vectors?">
            Embeddings are used for similarity search.
            They are not a replacement for the original text.
            Once relevant vectors are identified, we retrieve
            their associated text and send that text to the LLM.
          </Explanation>
        </Section>

        {/* 06 - RETRIEVAL */}
        <Section
          id="retrieval"
          number="06"
          title="Question Processing and Retrieval"
          description="When a user submits a question, our backend converts the question into an embedding and compares it with the previously stored document embeddings."
        >
          <Diagram>
            <FlowCard
              icon={MessageSquare}
              title="User Question"
              description="What is React?"
            />

            <Connector label="POST /api/ask" />

            <FlowCard
              icon={BrainCircuit}
              title="Question Embedding"
              description="Convert the question into a 384-dimensional vector using the same embedding model."
              file="embeddings.js"
            />

            <Connector />

            <FlowCard
              icon={Search}
              title="Vector Similarity Search"
              description="Compare the question embedding with stored chunk embeddings using cosine distance."
              file="retrieve.js"
            />

            <Connector />

            <FlowCard
              icon={Layers}
              title="Top 3 Relevant Chunks"
              description="Retrieve the original text, document title and similarity score."
            />
          </Diagram>

          <RetrievalDemo />

          <CodeExample
            title="rag.js — retrieval call"
            code={`const chunks = await retrieveChunks(question, 3);

const answer = await generateAnswer(question, chunks);`}
          />
        </Section>

        {/* 07 - COSINE SIMILARITY */}
        <Section
          id="similarity"
          number="07"
          title="Cosine Similarity"
          description="Cosine similarity measures the directional similarity between two non-zero vectors. It helps our application retrieve semantically related chunks rather than relying only on exact keyword matches."
        >
          <CosineSimilarityDemo />

          <CodeExample
            title="retrieve.js — pgvector similarity query"
            code={`SELECT
  dc.id,
  dc.content,
  dc.chunk_index,
  d.title AS document_title,
  1 - (dc.embedding <=> $1::vector) AS similarity
FROM document_chunks dc
JOIN documents d
  ON d.id = dc.document_id
ORDER BY dc.embedding <=> $1::vector ASC
LIMIT $2;`}
          />

          <Explanation title="Understanding the pgvector operator">
            The &lt;=&gt; operator returns cosine distance.
            Smaller distances indicate more similar vector
            directions. We subtract the distance from 1 to
            calculate cosine similarity and sort by ascending
            distance to retrieve the nearest chunks.
          </Explanation>

          <Explanation title="Similarity is not confidence">
            A similarity score of 0.8 does not mean the
            answer is 80% correct. It only describes the
            relationship between the question embedding and
            a document embedding. Answer correctness requires
            separate evaluation.
          </Explanation>
        </Section>

        {/* 08 - GENERATION */}
        <Section
          id="generation"
          number="08"
          title="Prompt Augmentation and Generation"
          description="After retrieval, the original question and retrieved text are combined with instructions to create an augmented prompt. This prompt is sent to Gemini for answer generation."
        >
          <Diagram>
            <Columns>
              <FlowCard
                icon={MessageSquare}
                title="User Question"
                description="What is React?"
              />

              <FlowCard
                icon={FileText}
                title="Retrieved Context"
                description="Relevant text from react-notes.pdf and other matching documents."
              />
            </Columns>

            <Connector />

            <Paper variant="outlined" sx={{ p: 2.5 }}>
              <Typography
                fontWeight={700}
                textAlign="center"
                sx={{ mb: 2 }}
              >
                Augmented Prompt
              </Typography>

              <Stack spacing={1.5}>
                {[
                  {
                    title: "Instructions",
                    text: "Answer using only the provided context. Do not invent information. Cite relevant sources.",
                    color: theme.palette.primary.main,
                  },
                  {
                    title: "Context",
                    text: "[Source 1] React is a JavaScript library for building user interfaces from reusable components.",
                    color: theme.palette.success.main,
                  },
                  {
                    title: "Question",
                    text: "What is React?",
                    color: theme.palette.warning.main,
                  },
                ].map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      borderLeft: `3px solid ${item.color}`,
                      bgcolor: alpha(item.color, 0.07),
                    }}
                  >
                    <Typography
                      variant="caption"
                      fontWeight={700}
                      sx={{ color: item.color }}
                    >
                      {item.title.toUpperCase()}
                    </Typography>

                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Connector label="Gemini API request" />

            <FlowCard
              icon={Sparkles}
              title="Gemini LLM"
              description="Understands the question and supplied context, then generates a natural-language response."
              file="generate.js"
            />

            <Connector />

            <Paper variant="outlined" sx={{ p: 2.5 }}>
              <Typography
                color="primary.main"
                fontWeight={700}
                sx={{ mb: 1.5 }}
              >
                Generated Answer
              </Typography>

              <Typography sx={{ lineHeight: 1.8 }}>
                React is a JavaScript library used for
                building user interfaces from reusable
                components. [Source 1]
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={1} alignItems="center">
                <FileText size={17} />

                <Typography variant="body2" color="text.secondary">
                  Source: react-notes.pdf
                </Typography>
              </Stack>
            </Paper>
          </Diagram>

          <Columns>
            <Explanation title="Original document text">
              React is a JavaScript library for building user
              interfaces from reusable components.
            </Explanation>

            <Explanation title="Generated answer">
              React is a JavaScript library used for building
              user interfaces from reusable components.
            </Explanation>
          </Columns>

          <Explanation title="Retrieval vs. generation">
            Retrieval finds existing information. Generation
            expresses that information in natural language.
            The answer does not need to be a word-for-word
            copy of the original document, but its factual
            claims should be supported by the retrieved context.
          </Explanation>

          <Explanation title="Source attribution">
            Our backend returns the retrieved chunks with
            source IDs, document titles, original content
            and similarity scores. The UI displays these
            sources alongside the answer. Retrieved sources
            are not necessarily all used by the LLM.
          </Explanation>

          <Alert severity="warning">
            Strict RAG mode instructs Gemini to answer only
            from retrieved context. There is no separate
            general-knowledge fallback. However, prompt
            instructions alone cannot guarantee that every
            generated claim is grounded.
          </Alert>
        </Section>

        {/* 09 - MCP */}
        <Section
          id="mcp"
          number="09"
          title="Model Context Protocol Integration"
          description="Our MCP server exposes the knowledge base to external AI hosts through a standardized protocol. It reuses the same retrieval engine as our React application."
        >
          <Diagram>
            <Columns>
              <FlowCard
                icon={Monitor}
                title="React Application"
                description="User interacts with our dedicated chat interface."
              />

              <FlowCard
                icon={Bot}
                title="External AI Host"
                description="An MCP-compatible AI application."
              />
            </Columns>

            <Columns>
              <Connector label="REST /api/ask" bidirectional />
              <Connector label="Streamable HTTP /mcp" bidirectional />
            </Columns>

            <Columns>
              <FlowCard
                icon={Sparkles}
                title="RAG Service"
                description="Retrieves context and generates answers using Gemini."
                file="rag.js"
              />

              <FlowCard
                icon={Network}
                title="MCP Server"
                description="Exposes the search_knowledge_base tool."
                file="mcp-server.js"
              />
            </Columns>

            <Connector bidirectional />

            <FlowCard
              icon={Search}
              title="Shared Retrieval Engine"
              description="Both entry points use the same semantic vector search."
              file="retrieve.js"
            />

            <Connector bidirectional />

            <FlowCard
              icon={Database}
              title="Shared Knowledge Base"
              description="PostgreSQL + pgvector"
              color={theme.palette.success.main}
            />
          </Diagram>

          <CodeExample
            title="MCP tool — illustrative request arguments"
            code={`Tool: search_knowledge_base

{
  "query": "What is React?",
  "topK": 3
}`}
          />

          <Columns>
            <Explanation title="REST API approach">
              Our React application calls the Express API.
              The backend retrieves relevant chunks and calls
              Gemini to generate the final answer.
            </Explanation>

            <Explanation title="MCP approach">
              An external AI host discovers and calls our
              MCP tool. The tool returns relevant chunks,
              and the external host can generate its own
              answer without our backend calling Gemini.
            </Explanation>
          </Columns>

          <Alert severity="info">
            The MCP endpoint is part of the same deployed
            Express backend. External host integration
            requires configuring that host to connect to
            the /mcp endpoint. The host controls its own
            generation behavior.
          </Alert>
        </Section>

        {/* 10 - DEPLOYMENT */}
        <Section
          id="deployment"
          number="10"
          title="Cloud Deployment"
          description="The frontend and backend are deployed independently on Vercel, while Neon provides persistent PostgreSQL storage."
        >
          <Diagram>
            <Columns>
              <FlowCard
                icon={Monitor}
                title="Browser"
                description="React + Material UI"
              />

              <FlowCard
                icon={Bot}
                title="External MCP Host"
                description="Optional external AI integration"
              />
            </Columns>

            <Connector label="HTTPS" bidirectional />

            <FlowCard
              icon={Cloud}
              title="Vercel Frontend"
              description="Hosts the React application and architecture page."
            />

            <Connector label="Frontend REST requests" />

            <FlowCard
              icon={Server}
              title="Vercel Backend"
              description="Express REST endpoints and the MCP server. External MCP hosts connect directly here."
            />

            <Connector bidirectional />

            <Columns>
              <FlowCard
                icon={Database}
                title="Neon Database"
                description="Persistent document and vector storage."
                color={theme.palette.success.main}
              />

              <FlowCard
                icon={Sparkles}
                title="Gemini API"
                description="Context-grounded answer generation."
              />
            </Columns>
          </Diagram>

          <Explanation title="Version 1 limitations">
            This is a foundational RAG implementation.
            The knowledge base is shared, document management
            is limited, retrieval uses a fixed Top-K value,
            and the application does not yet perform
            conversational retrieval, reranking or automated
            answer-grounding evaluation.
          </Explanation>

          <Alert severity="warning">
            The public demo should only contain non-sensitive
            documents. Authentication, authorization, ingestion
            limits and stronger URL-fetch security are important
            before using this architecture in production.
          </Alert>
        </Section>

        {/* Summary */}
        <Paper
          variant="outlined"
          sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, mb: 3 }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Workflow size={25} color={theme.palette.primary.main} />

            <Typography variant="h5" fontWeight={700}>
              The Complete RAG Journey
            </Typography>
          </Stack>

          <Typography
            color="text.secondary"
            sx={{ mt: 2, mb: 3, lineHeight: 1.8 }}
          >
            From unstructured documents to context-grounded
            answers, our entire pipeline is implemented
            using JavaScript without a high-level RAG framework.
          </Typography>

          <Stack
            direction="row"
            useFlexGap
            flexWrap="wrap"
            alignItems="center"
            spacing={1}
          >
            {[
              "Documents",
              "Extraction",
              "Chunking",
              "Embeddings",
              "Vector Storage",
              "Question",
              "Similarity Search",
              "Retrieved Context",
              "Augmented Prompt",
              "LLM",
              "Answer",
            ].map((step, index, items) => (
              <Stack
                key={step}
                direction="row"
                spacing={1}
                alignItems="center"
              >
                <Chip label={step} variant="outlined" />

                {index < items.length - 1 && (
                  <ArrowRight size={14} />
                )}
              </Stack>
            ))}
          </Stack>

          <Button
            component={Link}
            to="/"
            variant="contained"
            startIcon={<MessageSquare size={18} />}
            sx={{ mt: 3 }}
          >
            Try the RAG Assistant
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
