YEAR_DIR=2026

run-%:
	@bun ./$(YEAR_DIR)/$(addprefix day,$*)/index.ts
# Default target to create the folder and files
create-%:
	@mkdir -p $(YEAR_DIR)/day$*                # Create the folder named day<DAY>
	@touch $(YEAR_DIR)/day$*/dataset.txt       # Create an empty dataset.txt
	@cp bp.ts $(YEAR_DIR)/day$*/index.ts # Create and add content to index.js
	@open https://adventofcode.com/$(YEAR_DIR)/day/$*/input
