#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> blocks;
    for (int i = 0; i < n; i++) {
        int height;
        cin >> height;
        int highest = height;
        while (!blocks.empty() && blocks.back() > height) {
            highest = max(highest, blocks.back());
            blocks.pop_back();
        }
        blocks.push_back(highest);
    }
    cout << blocks.size() << "\n";
}
