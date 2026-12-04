import type { HomeworkDetails, HomeworkKind } from "@/lib/course-data";

type Exercise = readonly [title: string, action: string, evidence: string];
type Lesson = readonly [
  title: string,
  focus: string,
  output: string,
  exercises: readonly [Exercise, Exercise, Exercise, Exercise],
];

// Each lesson keeps its existing place in the schedule. Exercises are ordered
// Class Challenge 1, Class Challenge 2, Home Task 1, Home Task 2.
const catalog = [
  {
    title: "Machine Perception Lab",
    description: "Train machines to recognize objects and sounds. Learn how examples, label quality, and testing conditions shape what a model sees and hears.",
    tools: ["Teachable Machine"],
    lessons: [
      ["Objects Into Labels", "Train an image model on two kinds of objects and test it on examples it has never seen.", "First image classifier", [
        ["Sort the Supply Tray", "Collect image samples of pencils and erasers, label them, and train an Image Project.", "A screenshot showing both training classes"],
        ["Mystery Object Trial", "Test three new pencils and three new erasers. Write down the expected and predicted label for each.", "A six-row prediction log"],
        ["Kitchen Shape Sorter", "Train a fresh model on spoons and cups using your own object images. Test it on two new objects from each group.", "Four test results and one observation"],
        ["Teach a Friend the Labels", "Write label instructions for the two groups. Ask someone to sort four drawings or sort them yourself using only the instructions, then clarify one ambiguous rule.", "Your before-and-after label instructions"],
      ]],
      ["The Background Shortcut", "Test whether an image model learned the object or a background that happened to come with it.", "Background stress test", [
        ["Build a Confounded Model", "Train one object class against a dark background and another against a light background. Save four fresh test images.", "A description of your training setup and four expected labels"],
        ["Swap the Backdrop", "Show each object against both backgrounds. Compare the predictions with your expected labels.", "A four-cell comparison table"],
        ["Make the Background Fair", "Retrain with both objects represented equally on both backgrounds. Repeat the same four tests.", "Before-and-after results from the same four images"],
        ["Spot Another Shortcut", "Hold the background steady and vary only the camera angle or object distance. Explain the pattern you find.", "One changed condition, three predictions, and a conclusion"],
      ]],
      ["Few Examples, Big Assumptions", "Compare what happens when one label has many more examples than another.", "Balanced-data experiment", [
        ["Skew the Sample Count", "Train a model with substantially more examples of one class than the other, then test both classes with the same number of fresh images.", "Training counts and separate results for each class"],
        ["Match the Counts", "Add varied examples for the smaller class and rerun the original tests.", "A before-and-after comparison for the smaller class"],
        ["Count Variety, Too", "Compare repeated near-identical images with a same-size set that varies angle or distance, using the same test images.", "Two results tables and a sentence about variety"],
        ["Budget Ten More Images", "Choose how to spend ten extra examples across your classes and photo conditions. Explain what failure each group of examples addresses.", "A ten-image collection plan"],
      ]],
      ["Confidence and Uncertainty", "Investigate how model confidence relates to correct predictions and decide when to ask a person to check.", "Human-check rule", [
        ["Close Calls", "Test familiar objects and tricky look-alikes. Record the top label, confidence, and whether each result is correct.", "At least six trials with confidence and correctness"],
        ["Choose a Review Threshold", "Try two confidence cutoffs on the same trials. Count how many correct and incorrect predictions each sends for review.", "A comparison and your recommended cutoff"],
        ["Confident but Wrong", "Use a photo of an object outside both classes. Explain what its confidence score can and cannot tell you.", "One test screenshot and your explanation"],
        ["Write a Fallback", "Create a rule for accepting, retaking, or reviewing an image. Test the rule against three saved results.", "Your rule and its decision on three trials"],
      ]],
      ["Listening for Patterns", "Train an audio classifier on non-speech sounds and test it under different recording conditions.", "Sound classifier test log", [
        ["Tap or Crinkle", "Train an Audio Project using desk taps and paper crinkles, plus background sound. Use your own non-speech samples.", "Your labels and samples-per-label counts"],
        ["Near and Far", "Test both sounds near and farther from the microphone. Change only distance and record what the model predicts.", "A four-trial distance comparison"],
        ["Quiet Room, Busy Room", "Test your classifier in quiet and with a harmless background sound such as a fan. Use the same type of tap each time.", "A comparison of at least three trials per condition"],
        ["Tune Background Examples", "Add varied background samples and compare the model's false alarms on the same test conditions.", "Two false-alarm counts and a brief takeaway"],
      ]],
      ["Data Permission and Coverage", "Plan a collection that avoids personal data and checks performance across realistic conditions.", "Privacy-aware data plan", [
        ["Collect Without People", "Design two object labels using supplies or household items. List what you can collect without recording faces, voices, names, or private spaces.", "Two labels and a collection plan"],
        ["Write a Test Grid", "Choose two lighting conditions and two viewing angles. Record which combinations work and which need more examples.", "A completed two-by-two coverage grid"],
        ["Swap the Photographer", "If possible, have a second person supply object-only images, or recreate the setup from another viewpoint. Test without retraining first.", "Three transfer results and one suggested fix"],
        ["Limit the Claim", "Explain where your model has been tested, which condition remains untested, and which decision still needs a person.", "A three-part model limitation note"],
      ]],
      ["A Model Meets a New Scene", "Evaluate the same model on a fresh environment before and after adding targeted examples.", "Transfer and retest report", [
        ["Pack a Holdout Set", "Save six new images of your object classes from another spot. Label and set them aside before adding training examples.", "The six test labels and their recording conditions"],
        ["Fix One Failure Pattern", "Run your holdout set, identify a repeating failure, and collect different training examples aimed at it. Retest on the original holdout.", "The failure pattern and paired test results"],
        ["Try a Fresh Holdout", "Capture four brand-new images in a third setting. Check whether the improvement still shows up.", "Four predictions and an explanation of the result"],
        ["One Fix, One Trade-off", "Describe an improvement you can verify and a condition where your model remains unreliable.", "A short recommendation supported by test evidence"],
      ]],
      ["Perception Lab Field Test", "Turn your tests into a small field trial and explain what the model is ready to do.", "Model card with field evidence", [
        ["Blind Trial", "Label eight fresh object images before predicting them. Have a partner run the tests or reveal your labels only after you log predictions.", "An eight-trial results sheet"],
        ["Give It a Job", "Write one narrow use for your model, its expected input, and a step for handing uncertain results to a person.", "A three-part use guide"],
        ["Write a Model Card", "Summarize your dataset, best confirmed result, weakest tested condition, and appropriate use in one page.", "A one-page model card"],
        ["Design the Next Trial", "Choose one unanswered question about the model. Specify what stays fixed, what changes, and what outcome would change your decision.", "A repeatable follow-up test plan"],
      ]],
    ],
  },
  {
    title: "Prediction and Pattern Studio",
    description: "Turn tables into predictions and discoveries. Compare simple models, study their mistakes, and separate reliable results from misleading scores.",
    tools: ["Orange Data Mining"],
    lessons: [
      ["Features, Targets, and Examples", "Use the Iris dataset to distinguish inputs, labels, and patterns visible before training.", "Annotated feature chart", [
        ["Decode the Iris Table", "Load Iris in Orange. Identify the label and choose two measurements you could use to predict it.", "A labeled table screenshot with the target and inputs identified"],
        ["Plot Two Measurements", "Set Scatter Plot to two petal measurements and color by species. Describe where classes overlap or separate.", "An annotated scatter plot"],
        ["Change the Axes", "Plot two sepal measurements and compare class overlap with your petal chart.", "Two saved plots with a short comparison"],
        ["Name a Bad Input", "Imagine a column that repeats the species name in a code. Explain why that information would be unavailable for a genuinely new flower.", "A plain-language example of target leakage"],
      ]],
      ["The Majority-Class Baseline", "Build a simple benchmark for judging whether a classifier adds value.", "Baseline scorecard", [
        ["Count the Classes", "Use Distributions to count examples of each Iris species. Calculate the score you would get by always guessing the most frequent class.", "Your class counts and baseline calculation"],
        ["Baseline on a New Table", "Create a CSV with ten invented labels, with one more common than the others. Compute baseline accuracy and count which classes never get predicted.", "A ten-row table and its baseline result"],
        ["Baseline Versus Tree", "Compare your Iris baseline with the accuracy of a Tree in Test and Score. Explain what beating the baseline does not prove.", "Both scores and one limitation"],
        ["A Misleading Score", "Design a fictional class balance with at least 90% baseline accuracy. Explain which examples the majority rule would always miss.", "Class counts and a failure explanation"],
      ]],
      ["Decision Trees You Can Read", "Train a decision tree and trace its decisions back to data features.", "Two traced tree decisions", [
        ["Follow a Flower", "Connect Iris to Tree and inspect the Tree Viewer. Trace one path using the measurements in a row you select.", "The path and the resulting predicted class"],
        ["Short Tree, Deep Tree", "Train a shallow tree and a deeper tree on the same data. Compare the number of decisions needed along one path.", "Two paths with their lengths labeled"],
        ["Change One Measurement", "Pick a split condition and invent two rows that differ just on that measurement. Trace how the condition changes the path.", "Two example rows with traced decisions"],
        ["Explain a Leaf", "Choose a leaf in your tree. Write a brief explanation of how the inputs reach it and why similar-looking flowers might still be mislabeled.", "A traced leaf and one limitation"],
      ]],
      ["When Neighbors Vote", "Explore how the number of neighbors changes predictions for examples close to a class boundary.", "Neighbor-count comparison", [
        ["Find a Boundary", "Use a class-colored Iris scatter plot to select a flower near an overlapping region. Describe which types appear closest on that plot.", "One marked point with its nearby classes"],
        ["Test One and Five Neighbors", "Evaluate two kNN learners in the same Test and Score workflow using one and five neighbors.", "Two scores from the same evaluation"],
        ["Inspect a Disagreement", "Use Predictions to find a disagreement between the two learners, or report if all predictions agree. Record what you expected.", "One comparison row or an agreement tally"],
        ["Compare Neighbors and Trees", "Evaluate kNN and Tree in the same Test and Score widget. State which you would pick for a class demo and why.", "A two-model comparison and your choice"],
      ]],
      ["Test Data Stays Separate", "Learn why testing on training examples can overstate how well a model will handle new data.", "Evaluation workflow comparison", [
        ["Score the Familiar Examples", "Use Test and Score to evaluate a Tree on the training data. Record accuracy with the testing method named.", "A labeled training-data score"],
        ["Switch to Cross-Validation", "Evaluate the same learner with cross-validation. Explain where the test examples come from in each fold.", "Both scores and a fold explanation"],
        ["Try a Simpler Tree", "Reduce the tree depth and rerun cross-validation. Compare both tree settings and report which you would choose.", "Two cross-validation scores with their tree settings"],
        ["Write Test-Set Rules", "Write three instructions a teammate could follow to keep evaluation data separate while collecting, training, and reporting.", "A reusable three-step evaluation plan"],
      ]],
      ["Read the Mistakes", "Use a confusion matrix to see which classes are confused and why overall accuracy can hide them.", "Confusion-matrix reading", [
        ["Locate the Mix-Up", "Connect Test and Score to Confusion Matrix. Identify the largest off-diagonal count and name the actual and predicted labels.", "A labeled off-diagonal cell"],
        ["Look at Missed Examples", "Select one off-diagonal cell and pass those examples to Data Table. Compare two measurements across the selected rows.", "A short comparison of the mistaken examples"],
        ["Compare Error Patterns", "Evaluate a Tree and kNN on Iris. Compare the counts for the same pair of labels in both matrices.", "The two counts and a conclusion about that pair"],
        ["Pick the Costlier Mistake", "Imagine sorting books into return or repair. Define which error is more disruptive and explain which matrix cell you would watch.", "A named error, a reason, and its matrix position"],
      ]],
      ["Discover Groups Without Labels", "Use clustering to look for groups and check how feature choices affect them.", "Clustering comparison", [
        ["Hide the Species", "Set the Iris species column aside from the model inputs. Run k-Means with three clusters and plot the assignments.", "A cluster-colored plot"],
        ["Change the Cluster Count", "Compare two and three clusters for the same inputs. Note which group changes the most.", "Two plots and one tracked change"],
        ["Choose Different Measurements", "Run three clusters using only sepal measurements and again using only petal measurements. Keep the cluster count fixed.", "Two cluster plots with the input columns labeled"],
        ["Check the Hidden Labels", "Compare your cluster assignments with the original species labels after clustering. Explain why cluster numbers are not species names.", "One overlap or mismatch and your explanation"],
      ]],
      ["The Model Comparison Report", "Choose a predictor based on a fair comparison, concrete errors, and limits on when it should be used.", "Short evaluation report", [
        ["One Fair Comparison", "Compare two Iris classifiers using the same data inputs and cross-validation settings.", "A table with both models, settings, and scores"],
        ["Defend a Choice", "Use a confusion matrix to choose the better model for recognizing one species that matters to your scenario.", "A recommendation tied to an error count"],
        ["Rebuild the Workflow", "Recreate the model comparison in a clean Orange workflow. Check that the dataset, inputs, and evaluation settings match.", "A workflow screenshot and the results of the repeat"],
        ["Write What You Cannot Claim", "Summarize one reliable finding and one result you cannot claim without testing on different data.", "A brief report with one piece of evidence per finding"],
      ]],
    ],
  },
  {
    title: "Simulated Worlds and Decisions",
    description: "Explore how simple agents work together, respond to crowds, and make decisions with limited information. Use repeated experiments to compare rules.",
    tools: ["NetLogo"],
    lessons: [
      ["From Local Rules to Group Behavior", "Observe how simple rules for each agent can produce patterns across a whole simulation.", "Agent rule map", [
        ["Meet the Ant Agents", "Open Ants from the NetLogo Models Library. Watch one ant and sketch its actions before and after finding food.", "A two-state sketch supported by one observation"],
        ["Watch a Trail Form", "Run Ants and record what changes on the screen early, mid-run, and later. Try to explain one group pattern.", "Three observations and a possible rule behind them"],
        ["Start Over Twice", "Run Ants twice with the same settings. Identify a pattern that repeats and one detail that changes.", "A two-run comparison"],
        ["Invent a Local Rule", "On a paper grid, invent a rule for three toy delivery agents using only their nearest neighbors. Show three steps of the rule in use.", "A three-step diagram or numbered trace"],
      ]],
      ["Signals and Shared Memory", "Test how indirect signals can change a group's ability to find resources.", "Trail-strength experiment", [
        ["Trace a Signal", "Watch an ant travel back from food and compare the outbound and return paths. Note what other ants can observe.", "Two paths and a description of the shared signal"],
        ["Fast Versus Slow Evaporation", "Use two evaporation rates with the same population in Ants. Compare when a visible trail begins.", "Two starting settings and trail observations"],
        ["Hold One Slider Steady", "Vary diffusion across two runs while holding the other sliders constant. Draw or describe how wide the trails become.", "A paired comparison with fixed settings noted"],
        ["When a Signal Gets Stale", "Compare repeated observations at one fast and one slow evaporation setting after a food source runs out.", "A record of how long an old trail remains useful"],
      ]],
      ["Traffic and Shared Constraints", "Test how independent agents influence a shared road and create congestion.", "Traffic runs and observations", [
        ["Find a Traffic Jam", "Open Traffic Basic. Compare a sparse starting population with a crowded one. Describe how the cars change speed or spacing.", "Two runs with matching observation times"],
        ["Follow One Driver", "Observe one car before, during, and after a slowdown. Explain how it responds to nearby cars.", "A three-part observation log"],
        ["Measure Stops", "Count stops during a fixed-length run at two car densities. Repeat each setting and compare the counts.", "Four stop counts and a conclusion"],
        ["Propose a Better Rule", "Suggest one driver rule to reduce stop-and-go behavior. Predict one benefit and one possible consequence for surrounding cars.", "A rule proposal with a test plan"],
      ]],
      ["Feedback Loops in an Ecosystem", "Investigate how agents competing for resources create changes over time.", "Ecosystem comparison chart", [
        ["Predator and Prey Curves", "Open Wolf Sheep Predation. Track the two populations at the same intervals and describe when each line rises or falls.", "A chart or table of population counts"],
        ["Change a Starting Population", "Vary the starting number of wolves while keeping other settings fixed. Repeat each setting and compare the early sheep counts.", "Two settings with repeated observations"],
        ["Check an Extinction Claim", "Test a setting that appeared to lead to extinction. Run it again and explain what a single run cannot establish.", "Repeated outcomes at the same setting"],
        ["Name the Feedback Loop", "Draw a loop showing how the number of predators affects prey and how the number of prey affects predators.", "A labeled loop with one observation supporting it"],
      ]],
      ["Spread and Thresholds", "Use a simulated forest to investigate how changes in density affect the spread of a process across a network.", "Spread threshold experiment", [
        ["Trace a Path Across the Grid", "Open Fire in NetLogo. Observe where the spread stops and describe how neighboring trees affect it.", "A grid screenshot with a stopped path marked"],
        ["Bracket a Change", "Run a low-density and high-density forest. Try a density between them and compare how far the spread goes.", "Results for three densities"],
        ["Repeat Near the Boundary", "Pick a density near the change you observed and run it five times. Record how often the spread reaches the opposite side.", "Five outcomes and a frequency"],
        ["One Missing Part", "Propose one real-world factor the simulation leaves out. Explain how adding it could change your conclusion.", "One limitation and a testable prediction"],
      ]],
      ["Randomness and Repeatability", "Use repeated simulations to distinguish a repeatable result from a lucky run.", "Simulation repeatability log", [
        ["Same Settings, New Run", "Choose one NetLogo model used earlier. Run it three times and collect one measurement at the same tick each time.", "Three measurements at one fixed time"],
        ["Compare the Range", "Compare the spread of measurements at two different settings. Explain whether the settings are always easy to distinguish.", "Two ranges with identical observation rules"],
        ["Write a Run Recipe", "Specify the model, initial settings, number of runs, stopping rule, and what to record. Repeat the experiment using that written recipe.", "A written recipe and resulting observations"],
        ["Report Uncertainty", "Summarize what changes from run to run and whether you would collect more runs before deciding between settings.", "A short uncertainty note using your results"],
      ]],
      ["Competing Rules and Trade-offs", "Compare two simulated choices using more than one definition of success.", "Decision scorecard", [
        ["Choose Two Goals", "In Traffic Basic, choose two measurements such as stops and average speed. Define how you will record each.", "A two-metric measurement plan"],
        ["Compare Two Choices", "Run two traffic settings repeatedly with the same stopping rule. Report which does better on each metric.", "A paired scorecard showing both metrics"],
        ["Change Which Goal Matters", "Decide which setting you would choose with each metric treated as more important. Explain any change in your preferred setting.", "Two recommendations and the reasons behind them"],
        ["Test a Condition That Could Reverse It", "Choose one different initial condition that might reverse your decision. Run the comparison again and record the outcome.", "A follow-up comparison and an updated decision"],
      ]],
      ["The Agent Experiment Brief", "Present a repeatable simulation and defend a decision with evidence and a clear limitation.", "Agent simulation portfolio brief", [
        ["Run a Controlled Experiment", "Choose a model from the lab, define one variable to change, and repeat your experiment while holding other settings fixed.", "Settings, repeated results, and your selected measurement"],
        ["Review a Different Interpretation", "Write another plausible explanation for your result. Use a follow-up run to test the two explanations where possible.", "A competing explanation and a test result"],
        ["Write the Evidence Brief", "Explain the agent rule, show two observations, and connect them to one decision a reader could make.", "A one-page brief with two pieces of evidence"],
        ["Design the Next Experiment", "Identify what your model cannot tell you. Propose a new controlled experiment that tests one remaining question.", "A follow-up plan with input, measurement, and stopping rule"],
      ]],
    ],
  },
] as const satisfies readonly { title: string; description: string; tools: readonly string[]; lessons: readonly Lesson[] }[];

export const levelOneModuleContent = catalog.map(({ title, description }) => ({ title, description }));

export const levelOneSessionContent = catalog.map(({ lessons, tools }) =>
  lessons.map(([title, focus, studentOutput]) => ({
    title,
    focus,
    studentOutput,
    toolsCovered: [...tools],
    description: focus,
  })),
);

export function getLevelOneExercise(
  moduleNumber: number,
  sessionNumber: number,
  kind: HomeworkKind,
  number: 1 | 2,
): { title: string; description: string; details: HomeworkDetails } | undefined {
  const unit = catalog[moduleNumber - 1];
  const session = unit?.lessons[sessionNumber - 1];
  if (!session) return undefined;

  const exerciseIndex = (kind === "class_challenge" ? 0 : 2) + number - 1;
  const [title, action, evidence] = session[3][exerciseIndex];
  return {
    title,
    description: action,
    details: {
      moduleNumber,
      moduleTitle: unit.title,
      sessionNumber,
      sessionTitle: session[0],
      whatStudentsLearn: session[1],
      tools: [...unit.tools],
      aiType: unit.title,
      instructions: [action],
      deliverables: [evidence],
    },
  };
}

export function getLevelOneExerciseForStoredTitle(
  moduleNumber: number,
  sessionNumber: number,
  kind: HomeworkKind,
  title: string,
) {
  const stored = title.match(/^Module\s+(\d+)\s+·\s+Session\s+(\d+):.+\s+[—–-]\s+(Class Challenge|Home Task)\s+([12])$/i);
  if (stored) {
    const storedKind = stored[3].toLowerCase() === "class challenge" ? "class_challenge" : "home_task";
    if (Number(stored[1]) !== moduleNumber || Number(stored[2]) !== sessionNumber || storedKind !== kind) {
      return undefined;
    }
    return getLevelOneExercise(moduleNumber, sessionNumber, kind, stored[4] === "1" ? 1 : 2);
  }

  const numberedTitle = title.match(/^(Class Challenge|Home Task)\s+([12])$/i);
  if (numberedTitle) {
    const titledKind = numberedTitle[1].toLowerCase() === "class challenge" ? "class_challenge" : "home_task";
    if (titledKind === kind) {
      return getLevelOneExercise(moduleNumber, sessionNumber, kind, numberedTitle[2] === "1" ? 1 : 2);
    }
  }

  // The mentor editor may save the displayed title back to the original row.
  return ([1, 2] as const)
    .map((number) => getLevelOneExercise(moduleNumber, sessionNumber, kind, number))
    .find((exercise) => exercise?.title === title);
}
