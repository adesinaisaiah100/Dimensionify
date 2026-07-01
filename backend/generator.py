import json
from pydantic import BaseModel
from build123d import *

# 1. Define the Constraint Schema (What the Vision AI will output)
class HoleConstraints(BaseModel):
    diameter: float
    center_x: float
    center_y: float

class BaseConstraints(BaseModel):
    length: float
    width: float
    thickness: float

class PartConstraints(BaseModel):
    part_name: str
    base: BaseConstraints
    holes: list[HoleConstraints]

# 2. Simulate the Vision Agent's JSON output
mock_ai_json = """
{
    "part_name": "mounting_plate",
    "base": {
        "length": 100.0,
        "width": 50.0,
        "thickness": 5.0
    },
    "holes": [
        {"diameter": 10.0, "center_x": 0.0, "center_y": 0.0},
        {"diameter": 5.0, "center_x": 30.0, "center_y": 0.0},
        {"diameter": 5.0, "center_x": -30.0, "center_y": 0.0}
    ]
}
"""

def generate_cad(json_str: str, output_path: str):
    print("Parsing JSON constraints...")
    data = PartConstraints.model_validate_json(json_str)
    
    print(f"Building Part: {data.part_name}")
    # 3. Build the 3D model using build123d
    with BuildPart() as part:
        # Create the rectangular base
        Box(data.base.length, data.base.width, data.base.thickness)
        
        # Add the dimensioned holes
        with BuildSketch(part.faces().sort_by(Axis.Z)[-1]):
            for hole in data.holes:
                with Locations((hole.center_x, hole.center_y)):
                    Circle(radius=hole.diameter / 2)
        
        # Cut the sketch through the block
        extrude(amount=-data.base.thickness, mode=Mode.SUBTRACT)

    # 4. Export to STEP
    export_step(part.part, output_path)
    print(f"Success! Exported Parametric CAD to: {output_path}")

if __name__ == "__main__":
    output_filename = "mounting_plate.step"
    generate_cad(mock_ai_json, output_filename)
