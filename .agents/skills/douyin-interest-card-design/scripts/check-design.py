import argparse
import json
import re
from pathlib import Path


NATIVE_REASONS = {'user-no-image', 'numeric-data', 'semantic-geometry', 'text-task'}


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def validate_design(content, project_root):
    errors = []
    sections = re.findall(r'^## 视觉交接契约\s*\n(.*?)(?=^## |\Z)', content, re.M | re.S)
    if len(sections) != 1:
        return ['DESIGN.md must contain exactly one 视觉交接契约 section']
    blocks = re.findall(r'^```json\s*\n(.*?)^```\s*$', sections[0], re.M | re.S)
    if len(blocks) != 1:
        return ['视觉交接契约 must contain one JSON block']
    try:
        contract = json.loads(blocks[0])
    except json.JSONDecodeError as error:
        return [f'Invalid contract JSON: {error.msg}']
    if not isinstance(contract, dict):
        return ['Contract must be an object']
    surface = contract.get('surface')
    mode = contract.get('mode')
    if not isinstance(surface, str) or surface not in {'OpenCard', 'MicroApp', 'both'}:
        errors.append('surface must be OpenCard, MicroApp or both')
    if not isinstance(mode, str) or mode not in {'image', 'native'}:
        errors.append('mode must be image or native')
    reason = contract.get('nativeReason')
    if mode == 'native' and (not isinstance(reason, str) or reason not in NATIVE_REASONS):
        errors.append('nativeReason must use a documented no-image condition, not simple interaction or background')
    if mode == 'image' and reason is not None:
        errors.append('image mode cannot also claim a no-image exception')
    if not nonempty(contract.get('basis')):
        errors.append('basis must explain the task-content decision')
    if not nonempty(contract.get('visualFocus')):
        errors.append('visualFocus must state one visible focal point derived from theme and gameplay')
    assets = contract.get('assets')
    if not isinstance(assets, list):
        errors.append('assets must be an array')
        assets = []
    known_ids = set()
    ready_ids = set()
    for asset in assets:
        if not isinstance(asset, dict) or not nonempty(asset.get('id')):
            errors.append('Each asset needs an id')
            continue
        asset_id = asset['id']
        if asset_id in known_ids:
            errors.append(f'Duplicate asset id: {asset_id}')
        known_ids.add(asset_id)
        valid = True
        for field, allowed in [('role', {'subject', 'scene'}), ('status', {'ready'})]:
            if not isinstance(asset.get(field), str) or asset[field] not in allowed:
                errors.append(f'{asset_id}: {field} must be one of {sorted(allowed)}')
                valid = False
        if not nonempty(asset.get('observation')):
            errors.append(f'{asset_id}: actual image observation is required')
            valid = False
        resource = asset.get('resourceFile')
        if not nonempty(resource):
            errors.append(f'{asset_id}: resourceFile is required')
            valid = False
        else:
            path = (project_root / resource).resolve()
            if not path.is_relative_to(project_root.resolve()) or not path.is_file() or path.suffix.lower() not in {'.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg', '.json', '.js', '.mjs', '.ts', '.tsx'}:
                errors.append(f'{asset_id}: resourceFile must be an existing project resource or mapping, not the design prose')
                valid = False
        if valid:
            ready_ids.add(asset_id)
    if mode == 'image' and not ready_ids:
        errors.append('image mode requires ready subject assets, not only background/icon or a pending plan')
    states = contract.get('states')
    if not isinstance(states, list):
        errors.append('states must be an array')
        states = []
    covered = set()
    allowed_surfaces = {'OpenCard', 'MicroApp'} if surface == 'both' else {surface} if isinstance(surface, str) else set()
    for state in states:
        if not isinstance(state, dict):
            errors.append('Each state must be an object')
            continue
        state_surface, name = state.get('surface'), state.get('state')
        if not isinstance(state_surface, str) or state_surface not in allowed_surfaces or name not in ('initial', 'result'):
            errors.append('State surface/state does not match the requested output')
        else:
            covered.add((state_surface, name))
        for field in ['focalContent', 'small', 'larger']:
            if not nonempty(state.get(field)):
                errors.append(f'{state_surface}/{name}: {field} is required')
        references = state.get('assetIds')
        if not isinstance(references, list) or any(not isinstance(value, str) for value in references):
            errors.append(f'{state_surface}/{name}: assetIds must be a string array')
        elif any(value not in ready_ids for value in references):
            errors.append(f'{state_surface}/{name}: assetIds references unavailable assets')
        elif mode == 'image' and not references:
            errors.append(f'{state_surface}/{name}: subject consumption cannot be empty in image mode')
    required = set()
    if surface in ('both', 'OpenCard'):
        required.update({('OpenCard', 'initial'), ('OpenCard', 'result')})
    if surface in ('both', 'MicroApp'):
        required.add(('MicroApp', 'result'))
    if required - covered:
        errors.append(f'Missing state coverage: {sorted(required - covered)}')
    return errors


def main():
    parser = argparse.ArgumentParser(description='Check design handoff completeness, not visual quality or runtime behavior')
    parser.add_argument('design', type=Path)
    arguments = parser.parse_args()
    try:
        errors = validate_design(arguments.design.read_text(), arguments.design.resolve().parent)
    except (OSError, UnicodeError) as error:
        errors = [str(error)]
    print(json.dumps({'ok': not errors, 'errors': errors, 'scope': 'handoff structure only; verify prose, images and rendered output separately'}, ensure_ascii=False))
    return 1 if errors else 0


if __name__ == '__main__':
    raise SystemExit(main())
