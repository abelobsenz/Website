import os
import sys
import subprocess
from concurrent.futures import ProcessPoolExecutor

def install_pip_and_packages():
    required_packages = ['opencv-python', 'numpy', 'matplotlib', 'numba', 'tqdm']
    for package in required_packages:
        try:
            __import__(package.split('-')[0])
            print(f"{package} is already installed.")
        except ImportError:
            subprocess.check_call([sys.executable, "-m", "pip", "install", package])

def check_and_install_tkinter():
    try:
        import tkinter
        print("tkinter is already installed.")
    except ImportError:
        print("tkinter is not installed. Please install tkinter manually.")
        sys.exit()

if __name__ == "__main__":
    install_pip_and_packages()
    check_and_install_tkinter()


import tkinter as tk
from tkinter import filedialog
import cv2
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.widgets import RadioButtons, Button
from numba import jit
from tqdm import tqdm

@jit(nopython=True)
def remove_small_objects(labels, stats, min_area):
    for i in range(1, len(stats)):
        if stats[i, 4] < min_area:
            for y in range(labels.shape[0]):
                for x in range(labels.shape[1]):
                    if labels[y, x] == i:
                        labels[y, x] = 0
    return labels

@jit(nopython=True)
def post_process_mask(mask):
    height, width = mask.shape
    fill_pixels = []
    remove_pixels = []

   
    for y in range(1, height-1):
        for x in range(1, width-1):
            if mask[y, x] == 0:
                if (mask[y-8:y+8, x-8:x+8] > 0).sum() >= 150:
                    fill_pixels.append((y, x))
            else:
                if (mask[y-8:y+8, x-8:x+8] == 0).sum() >= 150:
                    remove_pixels.append((y, x))

   
    for y, x in fill_pixels:
        mask[y, x] = 255
    for y, x in remove_pixels:
        mask[y, x] = 0

    return mask

def compress_image(image):
    encode_param = [int(cv2.IMWRITE_TIFF_COMPRESSION), 1]
    _, compressed_image = cv2.imencode('.tiff', image, encode_param)
    return cv2.imdecode(compressed_image, cv2.IMREAD_GRAYSCALE)

def calculate_confluence(image_path, kernel_size=(5, 5), min_area=500, block_size=11, iterations=3):
    image = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    if image is None:
        raise ValueError("Image not found or the format is not supported. Make sure the image is in a supported format.")

    image = compress_image(image)

    threshold = cv2.adaptiveThreshold(image, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY_INV, block_size, 2)
    kernel = np.ones(kernel_size, np.uint8)
    closed = cv2.morphologyEx(threshold, cv2.MORPH_CLOSE, kernel, iterations=iterations)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(closed, connectivity=8)

    labels = remove_small_objects(labels, stats, min_area)

    mask = np.zeros_like(image)
    mask[labels > 0] = 255
    cell_area = np.sum(mask == 255)
    total_area = image.shape[0] * image.shape[1]
    confluence_percentage = (cell_area / total_area) * 100

    if confluence_percentage >= 3:
        mask = post_process_mask(mask)
        cell_area = np.sum(mask == 255)
        confluence_percentage = (cell_area / total_area) * 100

    return confluence_percentage, mask

def process_image(file, folder_path, kernel_size, min_area, block_size, iterations):
    image_path = os.path.join(folder_path, file)
    return calculate_confluence(image_path, kernel_size, min_area, block_size, iterations)

class ImageNavigator:
    def __init__(self, folder_path, valid_extensions):
        self.folder_path = folder_path
        self.valid_extensions = valid_extensions
        self.files = [f for f in os.listdir(folder_path) if os.path.isfile(os.path.join(folder_path, f)) and f.lower().endswith(valid_extensions)]
        self.index = 0
        self.results = {}

        if not self.files:
            print(f"No valid images found in the folder {folder_path}")
            return

        self.fig, (self.ax1, self.ax2) = plt.subplots(1, 2, figsize=(12, 6))
        self.fig.canvas.manager.set_window_title('Cell Confluence Analysis')
        plt.subplots_adjust(left=0.35, bottom=0.35)

        axprev = plt.axes([0.7, 0.01, 0.1, 0.05])
        axnext = plt.axes([0.81, 0.01, 0.1, 0.05])
        axsave = plt.axes([0.59, 0.01, 0.1, 0.05])
        axquit = plt.axes([0.48, 0.01, 0.1, 0.05])

        bprev = Button(axprev, 'Previous')
        bnext = Button(axnext, 'Next')
        bsave = Button(axsave, 'Save')
        bquit = Button(axquit, 'Quit')

        bprev.on_clicked(self.prev_image)
        bnext.on_clicked(self.next_image)
        bsave.on_clicked(self.save_results)
        bquit.on_clicked(self.quit)

        axkernel_label = plt.axes([0.05, 0.83, 0.2, 0.05], facecolor='lightgoldenrodyellow')
        axarea_label = plt.axes([0.05, 0.63, 0.2, 0.05], facecolor='lightgoldenrodyellow')
        axblock_label = plt.axes([0.05, 0.43, 0.2, 0.05], facecolor='lightgoldenrodyellow')
        axiterations_label = plt.axes([0.05, 0.23, 0.2, 0.05], facecolor='lightgoldenrodyellow')

        axkernel = plt.axes([0.05, 0.73, 0.2, 0.1], facecolor='lightgoldenrodyellow')
        axarea = plt.axes([0.05, 0.53, 0.2, 0.1], facecolor='lightgoldenrodyellow')
        axblock = plt.axes([0.05, 0.33, 0.2, 0.1], facecolor='lightgoldenrodyellow')
        axiterations = plt.axes([0.05, 0.13, 0.2, 0.1], facecolor='lightgoldenrodyellow')

        kernel_labels = [str(i) for i in range(2, 6)]
        area_labels = [str(i) for i in range(0, 1501, 500)]
        block_labels = [str(i) for i in range(3, 10, 2)]
        iterations_labels = [str(i) for i in range(1, 5)]

        self.kernel_radio = RadioButtons(axkernel, kernel_labels)
        self.area_radio = RadioButtons(axarea, area_labels)
        self.block_radio = RadioButtons(axblock, block_labels)
        self.iterations_radio = RadioButtons(axiterations, iterations_labels)

        self.kernel_radio.set_active(1)  
        self.area_radio.set_active(2)  
        self.block_radio.set_active(2)  
        self.iterations_radio.set_active(2)  

        self.kernel_radio.on_clicked(self.update_image)
        self.area_radio.on_clicked(self.update_image)
        self.block_radio.on_clicked(self.update_image)
        self.iterations_radio.on_clicked(self.update_image)

        self.update_image()

       
        axkernel_label.text(0.5, 0.5, 'Mask Fill', horizontalalignment='center', verticalalignment='center', transform=axkernel_label.transAxes)
        axarea_label.text(0.5, 0.5, 'Minimum Area', horizontalalignment='center', verticalalignment='center', transform=axarea_label.transAxes)
        axblock_label.text(0.5, 0.5, 'Block Size', horizontalalignment='center', verticalalignment='center', transform=axblock_label.transAxes)
        axiterations_label.text(0.5, 0.5, 'Mask Iterations', horizontalalignment='center', verticalalignment='center', transform=axiterations_label.transAxes)

        for ax in [axkernel_label, axarea_label, axblock_label, axiterations_label]:
            ax.set_xticks([])
            ax.set_yticks([])

        plt.show()

    def load_image(self, image_path):
        image = cv2.imread(image_path)
        if image is None:
            print(f"Error: Could not load image from path: {image_path}")
            return None
        return image, cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    def update_image(self, val=None):
        kernel_size = (int(self.kernel_radio.value_selected), int(self.kernel_radio.value_selected))
        min_area = int(self.area_radio.value_selected)
        block_size = int(self.block_radio.value_selected)
        iterations = int(self.iterations_radio.value_selected)

        self.color_image, self.gray_image = self.load_image(os.path.join(self.folder_path, self.files[self.index]))
        if self.gray_image is not None:
            confluence_percentage, mask = calculate_confluence(os.path.join(self.folder_path, self.files[self.index]), kernel_size, min_area, block_size, iterations)

            self.ax1.clear()
            self.ax2.clear()

            self.ax1.set_title(f'Original Image\n{self.files[self.index]}')
            self.ax1.imshow(cv2.cvtColor(self.color_image, cv2.COLOR_BGR2RGB))
            self.ax1.axis('off')

            self.ax2.set_title(f'Cell Mask\nConfluence: {confluence_percentage:.2f}%')
            self.ax2.imshow(mask, cmap='gray')
            self.ax2.axis('off')

            plt.draw()

            self.results[self.files[self.index]] = confluence_percentage

    def prev_image(self, event):
        if self.index > 0:
            self.index -= 1
            self.update_image()

    def next_image(self, event):
        if self.index < len(self.files) - 1:
            self.index += 1
            self.update_image()

    def save_results(self, event):
        self.process_all_images()

        kernel_size = (int(self.kernel_radio.value_selected), int(self.kernel_radio.value_selected))
        min_area = int(self.area_radio.value_selected)
        block_size = int(self.block_radio.value_selected)
        iterations = int(self.iterations_radio.value_selected)

        results_file_path = os.path.join(self.folder_path, 'ConfluenceResults.txt')
        with open(results_file_path, 'w') as file:
            file.write(f'Kernel Size = {kernel_size}\n')
            file.write(f'Min Area = {min_area}\n')
            file.write(f'Block Size = {block_size}\n')
            file.write(f'Num Iterations = {iterations}\n')
            for image_name, confluence in self.results.items():
                file.write(f'{image_name}\t{confluence:.2f}%\n')
        print(f'Results have been written to {results_file_path}')

    def quit(self, event):
        plt.close(self.fig)

    def process_all_images(self):
        kernel_size = (int(self.kernel_radio.value_selected), int(self.kernel_radio.value_selected))
        min_area = int(self.area_radio.value_selected)
        block_size = int(self.block_radio.value_selected)
        iterations = int(self.iterations_radio.value_selected)

        with ProcessPoolExecutor() as executor:
            futures = {executor.submit(process_image, file, self.folder_path, kernel_size, min_area, block_size, iterations): file for file in self.files}
            for future in tqdm(futures, desc="Processing images"):
                file = futures[future]
                try:
                    confluence_percentage, _ = future.result()
                    if confluence_percentage is not None:
                        self.results[file] = confluence_percentage
                except Exception as e:
                    print(f"Error processing image {file}: {e}")

def select_folder():
    import tkinter as tk
    from tkinter import filedialog

    root = tk.Tk()
    root.withdraw()
    folder_path = filedialog.askdirectory()
    if not folder_path:
        print("No folder selected. Exiting...")
        sys.exit()
    print(f"Selected folder: {folder_path}")
    return folder_path

def main():
    folder_path = select_folder()
    valid_extensions = ('.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.tif', '.gif')
    navigator = ImageNavigator(folder_path, valid_extensions)

if __name__ == "__main__":
    main()
