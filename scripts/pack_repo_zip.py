import os
import zipfile
import subprocess
import shutil

EXCLUDE_DIRS = {'node_modules', 'target', 'dist', 'build', '.idea', '.vscode', '__pycache__'}
EXCLUDE_FILES = {'repo.zip'}

def make_zip(output_filename):
    print(f"Creating {output_filename}...")
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk('.'):
            # Modify dirs in-place to skip excluded folders
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
            
            for file in files:
                if file in EXCLUDE_FILES or file.endswith('.tmp'):
                    continue
                
                file_path = os.path.join(root, file)
                # archive name relative to root
                arcname = os.path.relpath(file_path, '.')
                zipf.write(file_path, arcname)

    print(f"Zip created successfully: {os.path.getsize(output_filename)} bytes.")

def verify_zip(zip_path):
    print(f"Verifying {zip_path}...")
    with zipfile.ZipFile(zip_path, 'r') as zipf:
        namelist = zipf.namelist()
        git_entries = [name for name in namelist if name.startswith('.git/')]
        print(f"Total files in zip: {len(namelist)}")
        print(f"Total .git entries in zip: {len(git_entries)}")
        
        assert len(git_entries) > 0, "ERROR: No .git entries found in zip!"
        assert any('.git/HEAD' in name for name in namelist), "ERROR: .git/HEAD missing!"
        print("PASS: .git directory structure verified inside zip.")

    # Test test extraction
    test_dir = 'test_unzip_verify'
    if os.path.exists(test_dir):
        shutil.rmtree(test_dir)
    os.makedirs(test_dir)

    with zipfile.ZipFile(zip_path, 'r') as zipf:
        zipf.extractall(test_dir)

    # Run git log inside test extraction
    res = subprocess.run(['git', 'log', '--oneline', '-n', '5'], cwd=test_dir, capture_output=True, text=True)
    print("\nGit log from inside unzipped folder:")
    print(res.stdout)
    assert res.returncode == 0, "Git failed in unzipped folder!"

    # Clean up test dir
    shutil.rmtree(test_dir)
    print("ALL VERIFICATIONS PASSED 100%!")

if __name__ == '__main__':
    zip_name = 'repo.zip'
    make_zip(zip_name)
    verify_zip(zip_name)
