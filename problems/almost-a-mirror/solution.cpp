#include <bits/stdc++.h>
using namespace std;

int main() {
    string row;
    cin >> row;
    int n = row.size();

    int longest = 0, from = 0;
    for (int centre = 0; centre < n; centre++) {
        for (int right = centre; right <= centre + 1; right++) {
            int low = centre, high = right, wrong = 0;
            while (low >= 0 && high < n) {
                if (row[low] != row[high]) wrong++;
                if (wrong > 1) break;
                low--;
                high++;
            }
            if (high - low - 1 > longest) {
                longest = high - low - 1;
                from = low + 1;
            }
        }
    }

    cout << longest << ' ' << from + 1 << '\n';
}
