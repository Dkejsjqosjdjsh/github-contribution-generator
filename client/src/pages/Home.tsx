import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Copy, Check } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";

/**
 * GitHub Contribution Generator
 * 
 * Design Philosophy: Modern Tech Style
 * - Glassmorphism with neon cyan accents
 * - Dark background with light text
 * - Smooth transitions and hover effects
 * - Left panel for controls, right panel for preview
 */

interface ContributionDay {
  date: string;
  count: number;
}

function generateContributions(
  startYear: number,
  endYear: number,
  color: string,
  frequency: number
): ContributionDay[] {
  const contributions: ContributionDay[] = [];
  const startDate = new Date(startYear, 0, 1);
  const endDate = new Date(endYear, 11, 31);

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    // Random selection based on frequency
    const shouldContribute = Math.random() * 100 < frequency;
    if (shouldContribute) {
      contributions.push({
        date: dateStr,
        count: Math.floor(Math.random() * 5) + 1,
      });
    }
  }

  return contributions;
}

function generateGitScript(
  contributions: ContributionDay[],
  color: string
): string {
  let script = `#!/bin/bash\n\n# GitHub Contribution Generator Script\n# Generated on ${new Date().toISOString()}\n# Color: ${color}\n\necho "Starting GitHub contribution generation..."\n\n`;

  for (const contrib of contributions) {
    const [year, month, day] = contrib.date.split('-');
    script += `GIT_AUTHOR_DATE="${contrib.date}T12:00:00" GIT_COMMITTER_DATE="${contrib.date}T12:00:00" git commit --allow-empty -m "chore: contribution on ${contrib.date}" > /dev/null 2>&1\n`;
  }

  script += `\necho "Contributions generated successfully!"\necho "Total commits: ${contributions.length}"\necho "Run 'git push' to upload to GitHub"\n`;

  return script;
}

const colorOptions = [
  { label: "Neon Cyan", value: "cyan", hex: "#00d9ff" },
  { label: "Neon Purple", value: "purple", hex: "#9933ff" },
  { label: "Neon Orange", value: "orange", hex: "#ff6600" },
  { label: "Neon Green", value: "green", hex: "#00ff00" },
  { label: "Neon Pink", value: "pink", hex: "#ff0099" },
];

export default function Home() {
  const [startYear, setStartYear] = useState(2023);
  const [endYear, setEndYear] = useState(2024);
  const [selectedColor, setSelectedColor] = useState("cyan");
  const [frequency, setFrequency] = useState(30);
  const [copied, setCopied] = useState(false);

  const contributions = useMemo(
    () => generateContributions(startYear, endYear, selectedColor, frequency),
    [startYear, endYear, selectedColor, frequency]
  );

  const gitScript = useMemo(
    () => generateGitScript(contributions, selectedColor),
    [contributions, selectedColor]
  );

  const selectedColorObj = colorOptions.find((c) => c.value === selectedColor);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(gitScript);
    setCopied(true);
    toast.success("Script copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadScript = () => {
    const element = document.createElement("a");
    const file = new Blob([gitScript], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "generate-contributions.sh";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Script downloaded!");
  };

  return (
    <div className="gradient-bg min-h-screen">
      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            GitHub Contribution
            <span className="block" style={{ color: selectedColorObj?.hex }}>Generator</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Generate custom GitHub contributions with your chosen color and frequency. Perfect for visualizing your coding activity.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <Card className="glass glass-hover p-6">
              <h2 className="text-xl font-semibold mb-6 text-foreground">Configuration</h2>

              {/* Year Range */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="start-year" className="text-foreground mb-2 block">
                    Start Year
                  </Label>
                  <Input
                    id="start-year"
                    type="number"
                    min="2000"
                    max="2099"
                    value={startYear}
                    onChange={(e) => setStartYear(parseInt(e.target.value))}
                    className="glass"
                  />
                </div>

                <div>
                  <Label htmlFor="end-year" className="text-foreground mb-2 block">
                    End Year
                  </Label>
                  <Input
                    id="end-year"
                    type="number"
                    min="2000"
                    max="2099"
                    value={endYear}
                    onChange={(e) => setEndYear(parseInt(e.target.value))}
                    className="glass"
                  />
                </div>
              </div>

              {/* Color Selection */}
              <div className="mt-6">
                <Label htmlFor="color-select" className="text-foreground mb-2 block">
                  Contribution Color
                </Label>
                <Select value={selectedColor} onValueChange={setSelectedColor}>
                  <SelectTrigger className="glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass">
                    {colorOptions.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: color.hex }}
                          />
                          {color.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Frequency Slider */}
              <div className="mt-6">
                <Label htmlFor="frequency" className="text-foreground mb-4 block">
                  Contribution Frequency: <span style={{ color: selectedColorObj?.hex }}>{frequency}%</span>
                </Label>
                <Slider
                  id="frequency"
                  min={5}
                  max={100}
                  step={5}
                  value={[frequency]}
                  onValueChange={(value) => setFrequency(value[0])}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Higher percentage = more contribution days
                </p>
              </div>
            </Card>

            {/* Stats Card */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Contributions:</span>
                  <span className="font-semibold text-foreground">{contributions.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Year Range:</span>
                  <span className="font-semibold text-foreground">{startYear} - {endYear}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Days:</span>
                  <span className="font-semibold text-foreground">
                    {(endYear - startYear + 1) * 365}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Panel - Preview & Script */}
          <div className="space-y-6">
            {/* Color Preview */}
            <Card className="glass glass-hover p-6">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Color Preview</h2>
              <div
                className="w-full h-32 rounded-lg border-2 border-border/50 neon-glow smooth-transition"
                style={{
                  backgroundColor: selectedColorObj?.hex,
                  boxShadow: `0 0 30px ${selectedColorObj?.hex}80`,
                }}
              />
              <p className="mt-4 text-center text-muted-foreground">
                {selectedColorObj?.label} ({selectedColorObj?.hex})
              </p>
            </Card>

            {/* Script Output */}
            <Card className="glass glass-hover p-6">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Generated Script</h2>
              <div className="bg-background/50 rounded-lg p-4 mb-4 max-h-64 overflow-y-auto border border-border/30">
                <pre className="text-xs text-accent font-mono whitespace-pre-wrap break-words">
                  {gitScript}
                </pre>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={handleCopyScript}
                  variant="outline"
                  className="flex-1 glass-hover"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleDownloadScript}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-hover"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </Card>

            {/* Instructions */}
            <Card className="glass p-6 border-accent/30">
              <h3 className="text-lg font-semibold mb-3 text-foreground">How to Use</h3>
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                <li>Download or copy the generated script</li>
                <li>Navigate to your Git repository</li>
                <li>Run: <code className="text-accent bg-background/50 px-2 py-1 rounded">bash generate-contributions.sh</code></li>
                <li>Push to GitHub: <code className="text-accent bg-background/50 px-2 py-1 rounded">git push</code></li>
              </ol>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
