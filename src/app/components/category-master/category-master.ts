import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Category } from '../../model/category.model';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  imports: [FormsModule, NgClass],
  selector: 'app-category-master',
  styleUrl: './category-master.css',
  templateUrl: './category-master.html',
})
export class CategoryMaster implements OnInit {

  http = inject(HttpClient);

  categoryList = signal<Category[]>([]);

  ngOnInit() {
    this.getAllCategories();
  }

  newCategory: Category = {
    categoryId: 0,
    categoryName: '',
    isActive: true
  };

  getAllCategories() {
    this.http.get("https://api.freeprojectapi.com/api/Enquiry/get-categories").subscribe({
      next: (res: any) => {
        this.categoryList.set(res.data);
      },
      error: (error) => {
        console.error('Error fetching categories:', error);
      }
    })
  }

  saveCategory() {
    this.http.post("https://api.freeprojectapi.com/api/Enquiry/create-category", this.newCategory).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert('Category saved successfully!');
          this.getAllCategories(); // Refresh the category list after saving
        } else {
          alert(res.message || 'Failed to save category.');
        }
      },
      error: (error) => {
        console.error('Error saving category:', error);
      }
    })
  }

  updateCategory() {
    this.http.put("https://api.freeprojectapi.com/api/Enquiry/update-category/" + this.newCategory.categoryId, this.newCategory).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert('Category updated successfully!');
          this.getAllCategories(); // Refresh the category list after updating
        } else {
          alert(res.message || 'Failed to update category.');
        }
      },
      error: (error) => {
        console.error('Error updating category:', error);
      }
    })
  }

  editCategory(category: Category) {
    const strobj = JSON.stringify(category);
    const parsedObj = JSON.parse(strobj);
    this.newCategory = parsedObj;
  }

  deleteCategory(categoryId: number) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.http.delete("https://api.freeprojectapi.com/api/Enquiry/delete-category/" + categoryId).subscribe({
        next: (res: any) => {
          if (res.result) {
            alert('Category deleted successfully!');
            this.getAllCategories(); // Refresh the category list after deleting
          } else {
            alert(res.message || 'Failed to delete category.');
          }
        },
        error: (error) => {
          console.error('Error deleting category:', error);
        }
      })
    }
  }
}
