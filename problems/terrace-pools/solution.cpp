#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> heights(n);
    for (int &height : heights) cin >> height;

    int left = 0, right = n - 1;
    int leftWall = 0, rightWall = 0, deepest = 0;
    long long total = 0;
    while (left <= right) {
        leftWall = max(leftWall, heights[left]);
        rightWall = max(rightWall, heights[right]);
        int depth = leftWall < rightWall ? leftWall - heights[left++] : rightWall - heights[right--];
        total += depth;
        deepest = max(deepest, depth);
    }

    cout << total << ' ' << deepest << '\n';
}
