#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<vector<int>> places(n + 1);
    for (int i = 0; i < n; i++) {
        int colour;
        cin >> colour;
        places[colour].push_back(i);
    }

    int longest = 0, first = 0;
    for (auto& list : places) {
        size_t left = 0;
        for (size_t right = 0; right < list.size(); right++) {
            while (list[right] - list[left] + 1 - (int)(right - left + 1) > k) left++;
            int length = min(n, (int)(right - left + 1) + k);
            int before = left ? list[left - 1] + 1 : 0;
            int start = max({before, list[right] + 1 - length, 0});
            if (length > longest || (length == longest && start < first)) {
                longest = length;
                first = start;
            }
        }
    }
    cout << longest << ' ' << first + 1 << '\n';
}
