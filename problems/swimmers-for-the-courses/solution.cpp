#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Course {
    int place;
    long long missing, size;

    bool operator<(const Course& other) const {
        long long mine = missing * other.size * (other.size + 1);
        long long theirs = other.missing * size * (size + 1);
        if (mine != theirs) return mine < theirs;
        return place > other.place;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    priority_queue<Course> waiting;
    for (int i = 0; i < n; i++) {
        long long p, t;
        cin >> p >> t;
        waiting.push({i, t - p, t});
    }

    vector<int> joined(n);
    while (k--) {
        Course course = waiting.top();
        waiting.pop();
        joined[course.place]++;
        course.size++;
        waiting.push(course);
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << joined[i];
    cout << "\n";
}
